"""Captures d'écran du site : de captures/<Addon>/ vers le champ « captures » de addons.json.

Lancé par .github/workflows/captures.yml à chaque push qui touche captures/** (images déposées ou
supprimées sur le site de GitHub). Aussi en local, pour les essais :

    python .github/scripts/captures.py [dossier du site]      (défaut : dossier courant)

Ce que fait le script, à chaque fois sur TOUT le dossier captures/ (il ne dépend pas du push) :
  1. accepte .png .jpg .jpeg .webp dans captures/<Addon>/ (un <Addon> de addons.json) ; refuse le
     reste, avec la raison, dans le résumé ;
  2. réduit à 1920 px de large une image plus large (et retire les métadonnées EXIF : position GPS…) ;
  3. crée captures/<Addon>/miniatures/<fichier>.webp (960 px de large) et efface les miniatures
     dont l'image a disparu ;
  4. réécrit le champ « captures » de chaque addon : ordre = nom de fichier (01-…, 02-…). Une
     « légende » déjà écrite pour le même fichier est gardée. RIEN d'autre n'est touché dans
     addons.json (latest, history, updater… : vérifié avant d'écrire).

SUPPRESSION BORNÉE PAR LE CODE (21/12/2026, demande de l'utilisateur) — seule supprimer_miniature()
efface un fichier, et seulement si TOUT est vrai :
  * le fichier est dans captures/<Addon>/miniatures/ du dépôt, chemin RÉSOLU (realpath) compris :
    sinon, ARRÊT de sécurité (rien n'est écrit dans addons.json, le run échoue) ;
  * aucun lien symbolique sur le chemin (captures, captures/<Addon>, miniatures, le fichier) : ARRÊT ;
  * aucun « .. » ni séparateur dans le nom : ARRÊT ;
  * c'est un .webp que CE script a fabriqué (marque GUILDARKS dans ses données EXIF) ; un autre
    fichier n'est jamais effacé ni écrasé : il est signalé dans le résumé.
Le seul dossier retiré est miniatures/ lui-même, par os.rmdir, qui refuse un dossier non vide.

Idempotent : relancé sans changement, il ne modifie aucun fichier. Sorties (variables d'environnement,
facultatives) : RESUME (résumé Markdown), COMMIT_MSG (message de commit), REFUS (créé s'il y a des refus).
Code de sortie : 0 = fait (avec ou sans refus), 2 = arrêt de sécurité.
"""
import copy
import hashlib
import io
import json
import os
import re
import sys

from PIL import Image, ImageOps

PIXELS_MAX = 60_000_000      # ~ 8K x 7K : au-delà, refus (bombe de décompression)
Image.MAX_IMAGE_PIXELS = PIXELS_MAX

DOSSIER = "captures"
MINI = "miniatures"
EXTS = {".png": "PNG", ".jpg": "JPEG", ".jpeg": "JPEG", ".webp": "WEBP"}
LARGEUR_MAX = 1920
LARGEUR_MINI = 960
# Image de la carte (21/12/2026) : « carte.* » ou « 00-… », sinon la première. En dessous de cette
# largeur à l'origine, le site ne la met pas sur la carte (floue) : avertissement dans le résumé.
CARTE_MIN = 800
# Caractères qu'un nom de fichier ne doit pas porter : ils cassent une adresse web.
NOM_OK = re.compile(r'^[^\\/:*?"<>|#%&+]+$')
IGNORES = {".gitkeep"}
# Marque posée dans l'EXIF (ImageDescription) de chaque miniature fabriquée ici : c'est elle qui
# prouve qu'un .webp de miniatures/ vient de ce script, et qu'on a le droit de l'effacer.
TAG_DESCRIPTION = 0x010E
MARQUE = "GUILDARKS captures.py miniature v1"


class Arret(Exception):
    """Arrêt de sécurité : un chemin sort du dépôt, un lien symbolique, un nom avec « .. »."""


# ------------------------------------------------------------------------------------------------
# Chemins sûrs
# ------------------------------------------------------------------------------------------------
def _meme(a, b):
    return os.path.normcase(os.path.normpath(a)) == os.path.normcase(os.path.normpath(b))


def nom_sur(nom):
    """Un nom de fichier simple : pas de « .. », pas de séparateur, pas vide."""
    return bool(nom) and ".." not in nom and "/" not in nom and "\\" not in nom and nom not in (".", "..")


def dossier_sur(racine, *parties):
    """Chemin de captures/… vérifié : aucun lien symbolique, chemin résolu identique au chemin écrit.
    Rend le chemin (il peut ne pas exister encore). Lève Arret sinon."""
    reel_racine = os.path.realpath(racine)
    chemin = racine
    attendu = reel_racine
    for p in (DOSSIER,) + parties:
        if not nom_sur(p):
            raise Arret("nom de dossier refusé : « {} »".format(p))
        chemin = os.path.join(chemin, p)
        attendu = os.path.join(attendu, p)
        if os.path.islink(chemin):
            raise Arret("lien symbolique refusé : {}".format(os.path.relpath(chemin, racine)))
        if os.path.exists(chemin) and not _meme(os.path.realpath(chemin), attendu):
            raise Arret("chemin qui sort du dépôt : {}".format(os.path.relpath(chemin, racine)))
    return chemin


def est_notre_miniature(path):
    try:
        with Image.open(path) as im:
            return im.format == "WEBP" and im.getexif().get(TAG_DESCRIPTION) == MARQUE
    except Exception:
        return False


def supprimer_miniature(racine, aid, nom):
    """LA seule suppression de fichier du script. Rend True si effacé, False si ce n'est pas une
    miniature de ce script (laissée en place). Lève Arret si le chemin n'est pas sûr."""
    if not nom_sur(nom):
        raise Arret("nom refusé dans miniatures : « {} »".format(nom))
    mdir = dossier_sur(racine, aid, MINI)
    p = os.path.join(mdir, nom)
    if os.path.islink(p):
        raise Arret("lien symbolique refusé : {}/{}/{}/{}".format(DOSSIER, aid, MINI, nom))
    attendu = os.path.join(os.path.realpath(racine), DOSSIER, aid, MINI, nom)
    if not _meme(os.path.realpath(p), attendu):
        raise Arret("chemin qui sort de captures/{}/{}/ : {}".format(aid, MINI, nom))
    if not nom.lower().endswith(".webp") or not os.path.isfile(p) or not est_notre_miniature(p):
        return False
    os.remove(p)
    return True


# ------------------------------------------------------------------------------------------------
# Écritures
# ------------------------------------------------------------------------------------------------
def ecrire_manifeste(manifest, path):
    """Même écriture que publish_release.py : UTF-8, indentation 2, fin de ligne finale."""
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8", newline="\n") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, path)


def empreinte(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for bloc in iter(lambda: f.read(1 << 16), b""):
            h.update(bloc)
    return h.hexdigest()[:16]


def ecrire_si_change(path, data):
    """N'écrit que si le contenu change : pas de commit vide, pas de boucle."""
    if os.path.isfile(path):
        with open(path, "rb") as f:
            if f.read() == data:
                return False
    with open(path, "wb") as f:
        f.write(data)
    return True


def encoder(img, fmt, **kw):
    buf = io.BytesIO()
    img.save(buf, fmt, **kw)
    return buf.getvalue()


OPTIONS = {"PNG": {"optimize": True}, "JPEG": {"quality": 88, "optimize": True},
           "WEBP": {"quality": 88, "method": 6}}


def ouvrir(path, fmt_attendu):
    trop = "image trop grande (plus de {} millions de pixels)".format(PIXELS_MAX // 1_000_000)
    try:
        with Image.open(path) as img:
            if img.width * img.height > PIXELS_MAX:      # taille lue AVANT de décoder
                raise OverflowError
            img.load()
            fmt = img.format
            exif = img.getexif()
            img = ImageOps.exif_transpose(img)
    except (OverflowError, Image.DecompressionBombError):
        raise ValueError(trop)
    except Exception as e:   # fichier abîmé, faux .png…
        raise ValueError("image illisible ({})".format(type(e).__name__))
    if fmt != fmt_attendu:
        raise ValueError("le contenu est du {} alors que l'extension annonce du {}".format(fmt, fmt_attendu))
    if img.mode not in ("RGB", "RGBA", "L"):   # palette, 16 bits… : LANCZOS demande du RGB(A)
        img = img.convert("RGBA")
    return img, fmt, len(exif) > 0


def largeur_de(path):
    """Largeur d'une miniature existante (None si illisible) : refaite si LARGEUR_MINI a changé."""
    try:
        with Image.open(path) as im:
            return im.width
    except Exception:
        return None


def image_de_carte(captures):
    """Même choix que site.js (carteShot) : « carte.* », sinon « 00-… », sinon la première."""
    nom = lambda c: str(c.get("src", "")).rsplit("/", 1)[-1].lower()
    return (next((c for c in captures if nom(c).startswith("carte.")), None)
            or next((c for c in captures if nom(c).startswith("00-")), None)
            or (captures[0] if captures else None))


def traiter_image(racine, aid, nom, fmt_attendu, ancienne, refus):
    """Rend (entrée de captures, fichiers écrits). Lève ValueError = image refusée."""
    p = dossier_sur(racine, aid)
    path = os.path.join(p, nom)
    img, fmt, a_exif = ouvrir(path, fmt_attendu)
    ecrits = []

    if img.width > LARGEUR_MAX or a_exif:
        if img.width > LARGEUR_MAX:
            img = img.resize((LARGEUR_MAX, max(1, round(img.height * LARGEUR_MAX / img.width))), Image.LANCZOS)
        out = img.convert("RGB") if fmt == "JPEG" and img.mode not in ("RGB", "L") else img
        if ecrire_si_change(path, encoder(out, fmt, **OPTIONS[fmt])):
            ecrits.append(path)

    entree = {"src": "{}/{}/{}".format(DOSSIER, aid, nom)}
    sig = empreinte(path)
    mini_nom = nom + ".webp"
    mdir = dossier_sur(racine, aid, MINI)
    mini = os.path.join(mdir, mini_nom)
    if os.path.islink(mini):
        raise Arret("lien symbolique refusé : {}/{}/{}/{}".format(DOSSIER, aid, MINI, mini_nom))
    if os.path.exists(mini) and not est_notre_miniature(mini):
        # Un fichier qui n'est pas de nous porte ce nom : jamais écrasé. Le site montre l'image.
        refus.append(("{}/{}/{}/{}".format(DOSSIER, aid, MINI, mini_nom),
                      "fichier inconnu dans miniatures/ : ni écrasé ni effacé, à retirer à la main"))
    else:
        if (not os.path.isfile(mini) or (ancienne or {}).get("empreinte") != sig
                or largeur_de(mini) != min(img.width, LARGEUR_MINI)):
            m = img.convert("RGB") if img.mode == "L" else img
            if m.width > LARGEUR_MINI:
                m = m.resize((LARGEUR_MINI, max(1, round(m.height * LARGEUR_MINI / m.width))), Image.LANCZOS)
            ex = Image.Exif()
            ex[TAG_DESCRIPTION] = MARQUE
            os.makedirs(mdir, exist_ok=True)
            if ecrire_si_change(mini, encoder(m, "WEBP", quality=80, method=6, exif=ex.tobytes())):
                ecrits.append(mini)
        entree["mini"] = "{}/{}/{}/{}".format(DOSSIER, aid, MINI, mini_nom)
    if ancienne and ancienne.get("légende"):
        entree["légende"] = ancienne["légende"]
    entree.update({"largeur": img.width, "hauteur": img.height, "empreinte": sig})
    return entree, ecrits


# ------------------------------------------------------------------------------------------------
def traiter(racine):
    man_path = os.path.join(racine, "addons.json")
    with open(man_path, encoding="utf-8") as f:
        manifest = json.load(f)
    avant = copy.deepcopy(manifest)
    fiches = {a.get("id"): a for a in manifest.get("addons", []) if isinstance(a, dict) and a.get("id")}

    refus = []          # (chemin relatif, raison)
    avertis = []        # (addon, chemin, largeur) : image de carte trop petite
    bilan = {}          # id -> nombre de captures
    touches = []        # fichiers d'image écrits ou effacés

    base = dossier_sur(racine)
    for nom in sorted(os.listdir(base)) if os.path.isdir(base) else []:
        p = os.path.join(base, nom)
        if os.path.islink(p):
            raise Arret("lien symbolique refusé : {}/{}".format(DOSSIER, nom))
        if os.path.isfile(p):
            if nom not in IGNORES and nom.lower() != "readme.md":
                refus.append((DOSSIER + "/" + nom, "à mettre dans le dossier d'un addon : captures/<Addon>/"))
        elif nom not in fiches and any(x not in IGNORES for x in os.listdir(p)):
            refus.append((DOSSIER + "/" + nom + "/", "aucun addon « {} » dans addons.json".format(nom)))

    for aid, fiche in fiches.items():
        dossier = dossier_sur(racine, aid) if nom_sur(aid) else None
        if dossier is None:
            refus.append((aid, "identifiant d'addon impossible comme nom de dossier"))
            continue
        anciennes = {c.get("src"): c for c in fiche.get("captures") or [] if isinstance(c, dict)}
        nouvelles, valides = [], set()
        fichiers = sorted(os.listdir(dossier), key=lambda n: (n.lower(), n)) if os.path.isdir(dossier) else []
        for nom in fichiers:
            p = os.path.join(dossier, nom)
            rel = "{}/{}/{}".format(DOSSIER, aid, nom)
            if os.path.islink(p):
                refus.append((rel, "lien symbolique refusé (jamais suivi)"))
                continue
            if os.path.isdir(p):
                if nom != MINI:
                    refus.append((rel + "/", "pas de sous-dossier : dépose les images directement dans captures/{}/".format(aid)))
                continue
            if nom in IGNORES:
                continue
            ext = os.path.splitext(nom)[1].lower()
            if ext not in EXTS:
                refus.append((rel, "format refusé (seulement .png .jpg .jpeg .webp)"))
                continue
            if not NOM_OK.match(nom) or nom.startswith(".") or not nom_sur(nom):
                refus.append((rel, "nom de fichier refusé : enlève « .. » et les caractères \\ / : * ? \" < > | # % & +"))
                continue
            try:
                entree, ecrits = traiter_image(racine, aid, nom, EXTS[ext], anciennes.get(rel), refus)
            except ValueError as e:
                refus.append((rel, str(e)))
                continue
            touches += ecrits
            if "mini" in entree:
                valides.add(nom + ".webp")
            nouvelles.append(entree)

        # Miniatures orphelines (image supprimée ou refusée) : effacées, avec toutes les gardes.
        mdir = dossier_sur(racine, aid, MINI)
        if os.path.isdir(mdir):
            for m in sorted(os.listdir(mdir)):
                if m in valides:
                    continue
                if supprimer_miniature(racine, aid, m):
                    touches.append(os.path.join(mdir, m))
                elif not any(r[0].endswith("/" + MINI + "/" + m) for r in refus):
                    refus.append(("{}/{}/{}/{}".format(DOSSIER, aid, MINI, m),
                                  "fichier inconnu dans miniatures/ : pas effacé, à retirer à la main"))
            if not os.listdir(mdir):
                os.rmdir(dossier_sur(racine, aid, MINI))   # refuse un dossier non vide

        # Une capture écrite à la main hors de captures/ (assets/…) est gardée, après les autres.
        gardees = [c for c in fiche.get("captures") or []
                   if isinstance(c, dict) and not str(c.get("src", "")).startswith(DOSSIER + "/")]
        fiche["captures"] = nouvelles + gardees
        bilan[aid] = len(nouvelles)
        c = image_de_carte(fiche["captures"])
        if c and isinstance(c.get("largeur"), int) and c["largeur"] < CARTE_MIN:
            avertis.append((aid, c.get("src"), c["largeur"]))

    # Garde-fou : seul le champ « captures » des fiches a le droit de changer.
    def sans_captures(m):
        m = copy.deepcopy(m)
        for a in m.get("addons", []):
            if isinstance(a, dict):
                a.pop("captures", None)
        return m
    if sans_captures(avant) != sans_captures(manifest):
        raise Arret("addons.json aurait changé ailleurs que dans « captures »")
    anc = {a.get("id"): a for a in avant.get("addons", []) if isinstance(a, dict) and a.get("id")}
    change = [i for i, a in fiches.items()
              if (a.get("captures") or []) != (anc[i].get("captures") or [])]
    if change:
        ecrire_manifeste(manifest, man_path)
    return change, bilan, touches, refus, avertis


def main():
    racine = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    lignes = ["## Captures d'écran", ""]
    code = 0
    try:
        change, bilan, touches, refus, avertis = traiter(racine)
    except Arret as e:
        lignes.append("⛔ **Arrêt de sécurité** : {}. Rien n'a été publié : corrige le dépôt, puis relance.".format(e))
        change, bilan, touches, refus, avertis, code = [], {}, [], [], [], 2
    if code == 0:
        if change:
            lignes.append("✅ Site mis à jour : " + ", ".join(
                "**{}** ({} capture{})".format(i, bilan[i], "s" if bilan[i] > 1 else "") for i in change))
        elif touches:
            lignes.append("✅ Images retouchées (réduites ou miniatures refaites).")
        else:
            lignes.append("Rien à changer : le site montre déjà ces captures.")
    if avertis:
        lignes += ["", "### ⚠️ Image de carte trop petite (pas d'image sur la carte, seulement dans la galerie)", "",
                   "| Addon | Image | Largeur |", "|---|---|---|"]
        lignes += ["| {} | `{}` | {} px (minimum {}) |".format(a, s, w, CARTE_MIN) for a, s, w in avertis]
        lignes += ["", "Ajoute une capture d'au moins {} px de large nommée « carte.png » (ou « 00-… »).".format(CARTE_MIN)]
    if refus:
        lignes += ["", "### ❌ Fichiers refusés (pas sur le site)", "",
                   "| Fichier | Pourquoi |", "|---|---|"]
        lignes += ["| `{}` | {} |".format(r, w.replace("|", "\\|")) for r, w in refus]
        lignes += ["", "Supprime ou renomme ces fichiers sur GitHub : les autres images sont bien publiées."]
    resume = "\n".join(lignes) + "\n"
    msg = "Captures : " + (", ".join("{} ({})".format(i, bilan[i]) for i in change) if change else "images retouchées")
    for var, txt in (("RESUME", resume), ("COMMIT_MSG", msg + "\n")):
        if os.environ.get(var):
            with open(os.environ[var], "w", encoding="utf-8") as f:
                f.write(txt)
    if refus and os.environ.get("REFUS"):
        open(os.environ["REFUS"], "w").close()
    print(resume)
    return code


if __name__ == "__main__":
    sys.exit(main())
