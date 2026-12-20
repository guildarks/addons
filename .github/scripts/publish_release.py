"""Appelé par .github/workflows/release.yml quand une Release est publiée sur guildarks/addons.

Vérifie la Release (tag <Addon>-<x.y.z>, un seul zip <Addon>-<version>.zip, un seul dossier <Addon>/
avec <Addon>.toc dont ## Version = la version du tag, pas de police interdite, version nouvelle),
puis met à jour addons.json (latest + history). Python standard seulement, aucune dépendance.

Tag Updater-<x.y.z> (programme GUILDARKS Updater) : un seul fichier joint,
GUILDARKS-Updater-<x.y.z>-setup.exe ; seul le bloc « updater » de addons.json change
(version, date, url, sha256, taille), les fiches des addons ne sont jamais touchées.

Entrées (variables d'environnement) : GITHUB_EVENT_PATH, GITHUB_REPOSITORY, GITHUB_TOKEN,
GITHUB_STEP_SUMMARY (posées par GitHub) ; RESUME_OK, COMMIT_MSG (fichiers de sortie, posés par le workflow). Le texte de la Release est lu dans le fichier
d'événement, jamais interpolé dans une commande shell.

Code de sortie : 0 = addons.json mis à jour ; 1 = Release refusée (raison dans le résumé de l'Action).
Test local : python publish_release.py --local <event.json> <zip> <addons.json>
"""
import datetime
import hashlib
import io
import json
import os
import re
import sys
import urllib.error
import urllib.request
import zipfile

MANIFEST = "addons.json"
TAG_RE = re.compile(r"^([A-Za-z][A-Za-z0-9_]*)-(\d+\.\d+\.\d+)$")
# Le programme GUILDARKS Updater : vérifié AVANT TAG_RE (« Updater » n'est jamais un addon).
UPDATER_TAG_RE = re.compile(r"^Updater-(\d+\.\d+\.\d+)$")
# Seule adresse que le programme accepte (manifeste.rs, PREFIXE_ZIP).
DL_PREFIX = "https://github.com/guildarks/addons/releases/download/"
MAX_ZIP = 50 * 1024 * 1024
# Polices : seules celles-ci, sous OFL (OFL.txt à côté). Expressway, Continuum et toute autre police
# sans licence claire sont refusées (décision du 11/12/2026, rien sans licence dans un zip public).
FONT_EXT = (".ttf", ".otf", ".ttc", ".woff", ".woff2")
FONTS_OK = {"oswald-regular.ttf", "ptsansnarrow.ttf"}
FONTS_FORBIDDEN = ("expressway", "continuum")


class Refus(Exception):
    """La Release ne passe pas : le message est affiché tel quel dans le résumé de l'Action."""


class Reessai(Refus):
    """Panne passagère (mauvais téléchargement) : la Release est bonne, il suffit de relancer le run."""


def summary(md):
    path = os.environ.get("GITHUB_STEP_SUMMARY")
    if path:
        with open(path, "a", encoding="utf-8") as f:
            f.write(md + "\n")
    print(md)


def write_text(env_name, text):
    """Écrit dans le fichier nommé par cette variable (posée par le workflow), sinon à l'écran."""
    path = os.environ.get(env_name)
    if path:
        with open(path, "w", encoding="utf-8") as f:
            f.write(text + "\n")
    else:
        print(text)


def vkey(v):
    return tuple(int(n) for n in v.split("."))


def api_json(url):
    req = urllib.request.Request(url, headers={
        "Accept": "application/vnd.github+json",
        "Authorization": "Bearer " + os.environ["GITHUB_TOKEN"],
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "guildarks-addons-release"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def download(api_url):
    # Par l'API, adresse propre à CE fichier joint (releases/assets/<id>) : le 20/12/2026, l'adresse
    # publique releases/download/<tag>/<zip> servait encore, 8 s après, l'ancien zip d'une Release
    # supprimée puis recréée sous le même tag (cache) -> faux refus. Sans jeton : dépôt PUBLIC, et le
    # jeton ne doit pas suivre la redirection vers le stockage des fichiers.
    req = urllib.request.Request(api_url, headers={"User-Agent": "guildarks-addons-release",
                                                   "Accept": "application/octet-stream"})
    with urllib.request.urlopen(req, timeout=120) as r:
        data = r.read(MAX_ZIP + 1)
    if len(data) > MAX_ZIP:
        raise Refus("le fichier joint dépasse {} Mo.".format(MAX_ZIP // (1024 * 1024)))
    return data


def toc_meta(text):
    meta = {}
    for line in text.splitlines():
        m = re.match(r"\s*##\s*([^:]+):\s*(.*)$", line)
        if m:
            meta.setdefault(m.group(1).strip(), m.group(2).strip())
    return meta


def check_zip(data, addon, version):
    """Rend (jeux, avertissements). Lève Refus si le zip ne convient pas."""
    try:
        z = zipfile.ZipFile(io.BytesIO(data))
        bad = z.testzip()
    except zipfile.BadZipFile:
        raise Refus("le fichier joint n'est pas un zip valide.")
    if bad:
        raise Refus("zip abîmé (fichier `{}`).".format(bad))
    names = [n.replace("\\", "/") for n in z.namelist()]
    for n in names:
        if n.startswith("/") or re.match(r"^[A-Za-z]:", n) or ".." in n.split("/"):
            raise Refus("chemin dangereux dans le zip : `{}`.".format(n))
    tops = sorted({n.split("/", 1)[0] for n in names if n})
    if tops != [addon] or any("/" not in n for n in names):
        raise Refus("le zip doit contenir UN SEUL dossier `{}/` (trouvé à la racine : {}). "
                    "Zippe le dossier de l'addon lui-même, pas son contenu ni un dossier parent."
                    .format(addon, ", ".join("`{}`".format(t) for t in tops) or "rien"))
    lower = {n.lower(): n for n in names}
    toc_name = lower.get("{0}/{0}.toc".format(addon).lower())
    if not toc_name:
        raise Refus("`{0}/{0}.toc` est absent du zip.".format(addon))

    for n in names:
        base = n.rsplit("/", 1)[-1].lower()
        if not base.endswith(FONT_EXT):
            continue
        if any(f in base for f in FONTS_FORBIDDEN):
            raise Refus("police interdite dans le zip : `{}` (pas de licence claire). "
                        "Retire-la, ou fabrique le zip avec `tools\\release.py`.".format(n))
        folder = n.rsplit("/", 1)[0].lower()
        if base not in FONTS_OK or (folder + "/ofl.txt") not in lower:
            raise Refus("police non autorisée : `{}`. Seules {} passent, avec `OFL.txt` dans le même dossier."
                        .format(n, ", ".join(sorted(FONTS_OK))))

    meta = toc_meta(z.read(toc_name).decode("utf-8-sig", errors="replace"))
    toc_version = meta.get("Version", "")
    if toc_version != version:
        raise Refus("`## Version:` du .toc = `{}`, mais le tag annonce `{}`. Les deux doivent être identiques."
                    .format(toc_version or "(absente)", version))

    nums = set()
    for n in names:
        parts = n.split("/")
        if len(parts) == 2 and parts[1].lower().startswith(addon.lower()) and parts[1].lower().endswith(".toc"):
            nums.update(int(x) for x in re.findall(r"\d+", toc_meta(
                z.read(lower[n.lower()]).decode("utf-8-sig", errors="replace")).get("Interface", "")))
    jeux = (["retail"] if any(x >= 100000 for x in nums) else []) + (["forever"] if 16001 in nums else [])
    if not jeux:
        raise Refus("aucun jeu reconnu dans `## Interface:` du .toc (attendu : 12xxxx et/ou 16001).")
    return jeux


HEAD_RE = re.compile(r"^\s*(?:#+\s*)?(?:\*\*)?\s*(fr|français|francais|en|english|anglais)\s*(?:\*\*)?\s*:?\s*(?:\*\*)?\s*$", re.I)


def notes_from_body(body):
    """Texte de la Release -> {fr: [...], en: [...]}.
    Titres reconnus (seuls sur leur ligne) : FR / Français / **Français** / ## FR, et EN / English.
    Sans titre, le même texte sert aux deux langues. Les puces « - » / « * » sont retirées."""
    langs = {"fr": [], "en": []}
    common, cur = [], None
    for raw in (body or "").replace("\r", "").split("\n"):
        line = raw.strip()
        if not line:
            continue
        m = HEAD_RE.match(line)
        if m:
            cur = "fr" if m.group(1).lower() in ("fr", "français", "francais") else "en"
            continue
        if line.startswith("#") or line.lower().startswith(("sha-256", "jeux / games")):
            continue        # titres et lignes techniques des notes de tools/release.py
        line = re.sub(r"^[-*•]\s+", "", line)
        (langs[cur] if cur else common).append(line[:500])
    fr = langs["fr"] or common
    en = langs["en"] or common
    return {"fr": fr[:30] or ["Nouvelle version."], "en": en[:30] or ["New version."]}


def run(event, data, asset, manifest):
    """Cœur testable : rend (manifest modifié, lignes de résumé)."""
    rel = event["release"]
    tag = rel.get("tag_name", "")
    m = TAG_RE.match(tag)
    if not m:
        raise Refus("tag `{}` invalide : attendu `<Addon>-<x.y.z>`, par exemple `TTG_Bags-2.38.2`.".format(tag))
    addon, version = m.groups()
    if rel.get("draft") or rel.get("prerelease"):
        raise Refus("brouillon ou pré-version : rien n'est publié sur le site.")

    # L'empreinte D'ABORD : un mauvais téléchargement ne doit jamais devenir un faux refus.
    digest = hashlib.sha256(data).hexdigest()
    gh_digest = (asset.get("digest") or "").replace("sha256:", "")
    if gh_digest and gh_digest != digest:
        raise Reessai("le zip téléchargé n'a pas l'empreinte annoncée par GitHub (téléchargement raté).")
    jeux = check_zip(data, addon, version)

    entry = next((a for a in manifest.get("addons", []) if a.get("id") == addon), None)
    notes = []
    if entry is None:
        entry = {"id": addon, "nom": addon, "résumé": {"fr": "", "en": ""}, "catégorie": "ui",
                 "couleur": "#DEB870", "icône": "", "langues": [], "fonctions": {"fr": [], "en": []},
                 "commandes": [], "captures": [], "latest": None, "history": []}
        manifest.setdefault("addons", []).append(entry)
        notes.append("🆕 **Nouvel addon `{}`** : fiche créée avec un résumé VIDE et la catégorie `ui`. "
                     "Complète `résumé`, `catégorie`, `icône`, `langues`, `fonctions`, `commandes` dans "
                     "`addons.json` (format : docs/manifest.md).".format(addon))
    published = [r.get("version") for r in [entry.get("latest")] + list(entry.get("history") or []) if r]
    if version in published:
        raise Refus("`{} {}` est déjà publiée sur le site. Bumpe `## Version:` et refais une Release."
                    .format(addon, version))
    latest = (entry.get("latest") or {}).get("version")
    if latest and vkey(version) <= vkey(latest):
        raise Refus("`{} {}` n'est pas plus récente que la version publiée `{}`.".format(addon, version, latest))

    date = (rel.get("published_at") or datetime.datetime.utcnow().isoformat())[:10]
    new = {"version": version, "date": date, "url": asset["browser_download_url"], "sha256": digest,
           "taille": len(data), "jeux": jeux, "nouveautés": notes_from_body(rel.get("body"))}
    if entry.get("latest"):
        entry["history"] = [entry["latest"]] + list(entry.get("history") or [])
    entry.setdefault("history", [])
    entry["latest"] = new
    if entry.pop("status", None) == "soon":
        # Addon annoncé « à venir » : sa fiche (résumé, couleur, icône…) est GARDÉE, il devient publié.
        notes.append("🎉 `{}` était « à venir » : il passe en publié, sa fiche est gardée telle quelle.".format(addon))
    lines = ["✅ **{} {}** ajoutée au site.".format(addon, version), "",
             "| | |", "|---|---|",
             "| Jeux | {} |".format(", ".join(jeux)),
             "| Taille | {} octets |".format(len(data)),
             "| SHA-256 | `{}` |".format(digest),
             "| Nouveautés FR | {} |".format(" · ".join(new["nouveautés"]["fr"]).replace("|", "/")),
             "| Nouveautés EN | {} |".format(" · ".join(new["nouveautés"]["en"]).replace("|", "/")), ""] + notes
    return manifest, lines, addon, version


def updater_exe_name(version):
    return "GUILDARKS-Updater-{}-setup.exe".format(version)


def pick_updater_asset(rel):
    """Release Updater-<x.y.z> : UN seul fichier joint, l'installeur nommé exactement comme attendu."""
    m = UPDATER_TAG_RE.match(rel.get("tag_name", ""))
    if not m:
        raise Refus("tag `{}` invalide : attendu `Updater-<x.y.z>`, par exemple `Updater-0.3.0`."
                    .format(rel.get("tag_name", "")))
    expected = updater_exe_name(m.group(1))
    assets = rel.get("assets", [])
    if len(assets) != 1 or assets[0].get("name") != expected:
        raise Refus("il faut UN seul fichier joint, nommé exactement `{}` (trouvé : {}).".format(
            expected, ", ".join("`{}`".format(a.get("name")) for a in assets) or "aucun"))
    return assets[0]


def run_updater(event, data, asset, manifest):
    """Release du programme : met à jour le seul bloc « updater ». Rend (manifest, lignes, nom, version)."""
    rel = event["release"]
    tag = rel.get("tag_name", "")
    m = UPDATER_TAG_RE.match(tag)
    if not m:
        raise Refus("tag `{}` invalide : attendu `Updater-<x.y.z>`.".format(tag))
    version = m.group(1)
    if rel.get("draft") or rel.get("prerelease"):
        raise Refus("brouillon ou pré-version : rien n'est publié sur le site.")
    digest = hashlib.sha256(data).hexdigest()
    gh_digest = (asset.get("digest") or "").replace("sha256:", "")
    if gh_digest and gh_digest != digest:
        raise Reessai("l'installeur téléchargé n'a pas l'empreinte annoncée par GitHub (téléchargement raté).")
    if not data.startswith(b"MZ"):
        raise Refus("le fichier joint n'est pas un programme Windows (.exe).")
    url = asset.get("browser_download_url", "")
    if url != DL_PREFIX + tag + "/" + updater_exe_name(version):
        raise Refus("adresse du fichier joint inattendue : `{}`.".format(url))
    old = manifest.get("updater")
    old_v = old.get("version") if isinstance(old, dict) else None
    if old_v and re.match(r"^\d+\.\d+\.\d+$", str(old_v)) and vkey(version) <= vkey(old_v):
        raise Refus("GUILDARKS Updater `{}` n'est pas plus récent que la version publiée `{}`."
                    .format(version, old_v))
    date = (rel.get("published_at") or datetime.datetime.utcnow().isoformat())[:10]
    manifest["updater"] = {"version": version, "date": date, "url": url, "sha256": digest, "taille": len(data)}
    lines = ["✅ **GUILDARKS Updater {}** publié : les programmes installés le proposeront au prochain lancement."
             .format(version), "",
             "| | |", "|---|---|",
             "| Taille | {} octets |".format(len(data)),
             "| SHA-256 | `{}` |".format(digest), "",
             "Les fiches des addons n'ont pas changé."]
    return manifest, lines, "GUILDARKS Updater", version


def pick_asset(rel, addon_hint):
    zips = [a for a in rel.get("assets", []) if a.get("name", "").lower().endswith(".zip")]
    expected = rel.get("tag_name", "") + ".zip"
    if len(zips) != 1 or zips[0]["name"] != expected:
        raise Refus("il faut UN seul zip joint, nommé exactement `{}` (trouvé : {}).".format(
            expected, ", ".join("`{}`".format(a["name"]) for a in zips) or "aucun"))
    return zips[0]


def write_manifest(manifest, path):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8", newline="\n") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, path)


def main():
    local = sys.argv[1:2] == ["--local"]
    if local:
        event_path, zip_path, manifest_path = sys.argv[2:5]
    else:
        event_path, manifest_path = os.environ["GITHUB_EVENT_PATH"], MANIFEST
    with open(event_path, encoding="utf-8") as f:
        event = json.load(f)
    try:
        if local:
            rel = event["release"]
            with open(zip_path, "rb") as f:
                data = f.read()
        else:
            # Relire la Release par l'API : la liste des fichiers joints y est à jour.
            try:
                rel = api_json("https://api.github.com/repos/{}/releases/{}".format(
                    os.environ["GITHUB_REPOSITORY"], event["release"]["id"]))
            except (urllib.error.URLError, OSError) as e:
                raise Reessai("lecture de la Release par l'API impossible ({}).".format(e))
            event = dict(event, release=rel)
            rel = event["release"]
        programme = bool(UPDATER_TAG_RE.match(rel.get("tag_name", "")))
        asset = pick_updater_asset(rel) if programme else pick_asset(rel, None)
        if not local:
            try:
                data = download(asset["url"])
            except (urllib.error.URLError, OSError) as e:   # limite d'API, réseau, délai dépassé
                raise Reessai("téléchargement du zip impossible ({}).".format(e))
        with open(manifest_path, encoding="utf-8") as f:
            manifest = json.load(f)
        if programme:
            manifest, lines, addon, version = run_updater(event, data, asset, manifest)
        else:
            manifest, lines, addon, version = run(event, data, asset, manifest)
    except Reessai as e:
        summary("⚠️ **Panne passagère** : " + str(e) + "\n\nLa Release est sans doute bonne : ne la supprime "
                "pas, relance ce run (« Re-run all jobs »). Le site n'a pas changé.")
        sys.exit(1)
    except Refus as e:
        summary("❌ **Release refusée** : " + str(e) + "\n\nLe site n'a pas changé. Supprime cette Release "
                "(et son tag), corrige, puis recommence.")
        sys.exit(1)
    write_manifest(manifest, manifest_path)
    # Le ✅ n'est PAS écrit dans le résumé ici : le workflow l'y recopie seulement si le push réussit.
    write_text("RESUME_OK", "\n".join(lines))
    write_text("COMMIT_MSG", "{} {} : publié{} par Release".format(addon, version, "" if programme else "e"))


if __name__ == "__main__":
    main()
