/* GUILDARKS Addons — script partagé par toutes les pages. Aucun framework, aucune compilation.
 * Tout le contenu des addons vient de addons.json (format : docs/manifest.md du dossier guildarks-dist).
 * Ici : les textes de l'interface (FR/EN), les noms affichés, les dessins et le rendu. */
(() => {
'use strict';
const REPO = 'https://github.com/guildarks/addons';
const REPORT_URL = 'https://tally.so/r/5X2BaM';   // lien du formulaire Tally (https://tally.so/r/…) ; vide = bouton caché
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || 'home';
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const params = new URLSearchParams(location.search);
/* Stockage du navigateur : peut être interdit (navigation privée, réglages), jamais bloquant. */
const lire = (s, k) => { try { return window[s].getItem(k); } catch (e) { return null; } };
const ecrire = (s, k, v) => { try { window[s].setItem(k, v); } catch (e) {} };

/* ---------- langue ---------- */
let L = (() => {
  const v = lire('localStorage', 'gd-lang');
  if (v === 'fr' || v === 'en') return v;
  return /^fr\b/i.test(navigator.language || 'fr') ? 'fr' : 'en';
})();

/* ---------- textes de l'interface ---------- */
const T = {
  nav_home: ['Accueil', 'Home'], nav_addons: ['Addons', 'Addons'], nav_install: ['Installation', 'Install'],
  title_home: ['GUILDARKS Addons', 'GUILDARKS Addons'], title_addons: ['Tous les addons — GUILDARKS', 'All addons — GUILDARKS'],
  title_install: ['Installer un addon — GUILDARKS', 'Install an addon — GUILDARKS'], title_addon: ['Addon — GUILDARKS', 'Addon — GUILDARKS'],
  kick_new: ['Nouveau :', 'New:'],
  h1: ['Une interface WoW <em>moderne</em>, addon par addon.', 'A <em>modern</em> WoW interface, one addon at a time.'],
  hero_p: ['Les addons GUILDARKS pour World of Warcraft. Chacun marche seul, en français ou en anglais, sur Retail et WoW Forever.',
           'GUILDARKS addons for World of Warcraft. Each one works on its own, in English or French, on Retail and WoW Forever.'],
  see: ['Voir les addons', 'Browse addons'], how: ['Comment installer', 'How to install'],
  st1: ['addons', 'addons'], st2: ['deux langues', 'two languages'], st3: ['deux versions du jeu', 'two game versions'],
  w1t: ['Prends seulement ce qu\'il te faut', 'Take only what you need'], w1d: ['Chaque addon est autonome. Pas de gros pack obligatoire.', 'Every addon is standalone. No big mandatory pack.'],
  w2t: ['Léger et sans taint', 'Light and taint-free'], w2d: ['Pensés pour le combat : aucune action bloquée, peu de mémoire.', 'Built for combat: no blocked actions, low memory.'],
  w3t: ['Fichiers vérifiables', 'Verifiable files'], w3d: ['Chaque zip est publié sur GitHub avec son empreinte SHA-256.', 'Every zip is published on GitHub with its SHA-256 fingerprint.'],
  cmT: ['Commentaires', 'Comments'], cmD: ['Un souci, une idée, une question ? Écris-le ici (il faut un compte GitHub, gratuit). Pour un bug, donne ta version de l’addon et du jeu (Retail ou Forever).', 'A problem, an idea, a question? Write it here (a free GitHub account is needed). For a bug, give your addon version and your game (Retail or Forever).'],
  cmRep: ['Signaler un problème sans compte', 'Report a problem, no account'], cmRepD: ['Formulaire privé : seul GUILDARKS le lit.', 'Private form: only GUILDARKS reads it.'],
  feat: ['À la une', 'Featured'], featd: ['Les derniers addons mis à jour.', 'The latest updated addons.'],
  all: ['Tous les addons', 'All addons'], alld: ['Clique sur un addon pour voir sa fiche et le télécharger.', 'Click an addon to see its page and download it.'],
  ph: ['Nom ou fonction : sacs, quête, minicarte…', 'Name or feature: bags, quest, minimap…'], none: ['Aucun addon ne correspond. Essaie un autre mot.', 'No addon matches. Try another word.'],
  inst: ['Installer un addon', 'Install an addon'],
  instd: ['Deux façons : avec GUILDARKS Updater (Windows), qui installe et met à jour tes addons pour toi, ou à la main en quatre étapes.',
          'Two ways: with GUILDARKS Updater (Windows), which installs and updates your addons for you, or by hand in four steps.'],
  updDl: ['Télécharger GUILDARKS Updater', 'Download GUILDARKS Updater'],
  updNote: ['Windows peut afficher « Windows a protégé votre ordinateur » : le programme n\'est pas signé. Clique « Informations complémentaires », puis « Exécuter quand même ».',
            'Windows may show "Windows protected your PC": the program is not signed. Click "More info", then "Run anyway".'],
  updMore: ['En savoir plus', 'Learn more'],
  m1: ['Avec GUILDARKS Updater', 'With GUILDARKS Updater'],
  up_p: ['Un petit programme Windows qui trouve tes jeux (Retail et WoW Forever), installe les addons GUILDARKS que tu choisis et les tient à jour. Il sauvegarde chaque version avant de la remplacer et se met à jour tout seul.',
         'A small Windows program that finds your games (Retail and WoW Forever), installs the GUILDARKS addons you pick and keeps them up to date. It backs up every version before replacing it and updates itself.'],
  s1: ['Télécharge l\'installeur avec le bouton ci-dessus, puis lance-le. Il s\'installe pour ton compte Windows, sans droits administrateur, avec un raccourci sur le bureau et dans le menu Démarrer.',
       'Download the installer with the button above, then run it. It installs for your Windows account, without admin rights, with a shortcut on the desktop and in the Start menu.'],
  s2: ['Si Windows affiche « Windows a protégé votre ordinateur » (SmartScreen) : clique « Informations complémentaires », puis « Exécuter quand même ».',
       'If Windows shows "Windows protected your PC" (SmartScreen): click "More info", then "Run anyway".'],
  s2b: ['C\'est normal : GUILDARKS Updater n\'est pas signé (un certificat de signature est payant). Tu peux vérifier le fichier avec son empreinte SHA-256, en bas de cette page.',
        'This is expected: GUILDARKS Updater is not signed (a code-signing certificate costs money). You can check the file with its SHA-256 fingerprint, at the bottom of this page.'],
  s3: ['Ouvre GUILDARKS Updater : il trouve tes jeux. Choisis tes addons et clique « Installer ». Ensuite, « Tout mettre à jour » suffit.',
       'Open GUILDARKS Updater: it finds your games. Pick your addons and click "Install". After that, "Update all" is all you need.'],
  s4: ['Pour le désinstaller : Paramètres Windows → Applications. Il ne touche jamais à tes addons installés, ni à tes jeux, ni à tes réglages de jeu (WTF). La case « Supprimer aussi mes réglages et sauvegardes » (décochée par défaut) efface seulement ses propres réglages.',
       'To uninstall it: Windows Settings → Apps. It never touches your installed addons, your games or your game settings (WTF). The "Also delete my settings and backups" box (unchecked by default) only deletes its own settings.'],
  m2: ['À la main', 'By hand'],
  t1: ['Télécharge le zip sur la fiche de l\'addon.', 'Download the zip from the addon\'s page.'],
  t2: ['Ouvre le dossier des addons de ton jeu :', 'Open your game\'s addons folder:'],
  t2b: ['Pour WoW Forever : <code>_forever_</code> au lieu de <code>_retail_</code>.', 'For WoW Forever: <code>_forever_</code> instead of <code>_retail_</code>.'],
  t3: ['Extrais le zip dedans : tu dois obtenir un dossier au nom de l\'addon (par exemple « TTG_Bags ») avec son fichier .toc à l\'intérieur.',
       'Extract the zip there: you should get a folder named after the addon (for example "TTG_Bags") with its .toc file inside.'],
  t3b: ['Pas de dossier en double (<code>AddOns\\TTG_Bags\\TTG_Bags</code>) : le jeu ne le verrait pas.', 'No doubled folder (<code>AddOns\\TTG_Bags\\TTG_Bags</code>): the game would not see it.'],
  t4: ['Lance le jeu, ou tape <code>/reload</code> s\'il est déjà ouvert.', 'Start the game, or type <code>/reload</code> if it is already running.'],
  m3: ['Mettre à jour', 'Update'],
  u1: ['Ferme le jeu, supprime l\'ancien dossier de l\'addon, puis refais les étapes ci-dessus avec le nouveau zip. Tes réglages sont gardés : ils sont rangés ailleurs (dossier WTF).',
       'Close the game, delete the addon\'s old folder, then repeat the steps above with the new zip. Your settings are kept: they live elsewhere (WTF folder).'],
  m4: ['Vérifier le fichier (facultatif)', 'Check the file (optional)'],
  v1: ['Chaque fiche donne l\'empreinte SHA-256 du zip. Sous Windows, ouvre PowerShell dans le dossier du zip et tape :', 'Each page gives the zip\'s SHA-256 fingerprint. On Windows, open PowerShell in the zip\'s folder and type:'],
  v2: ['Le résultat doit être identique à l\'empreinte de la fiche. Sinon, ne l\'installe pas et retélécharge-le.', 'The result must match the fingerprint on the page. If not, do not install it: download it again.'],
  v3: ['Empreinte SHA-256 de l\'installeur de GUILDARKS Updater (même commande, avec son nom de fichier) :', 'SHA-256 fingerprint of the GUILDARKS Updater installer (same command, with its file name):'],
  copy: ['Copier', 'Copy'], copied: ['Copié', 'Copied'], copyFail: ['Copie impossible : sélectionne le texte à la main.', 'Could not copy: select the text by hand.'],
  rights: ['Tous droits réservés.', 'All rights reserved.'],
  foot: ['World of Warcraft est une marque de Blizzard Entertainment. Site non affilié à Blizzard.', 'World of Warcraft is a trademark of Blizzard Entertainment. This site is not affiliated with Blizzard.'],
  back: ['Tous les addons', 'All addons'], dl: ['Télécharger', 'Download'], soon: ['Bientôt', 'Soon'],
  tab_desc: ['Description', 'Description'], tab_shots: ['Captures', 'Screenshots'], tab_rel: ['Versions', 'Releases'], tab_inst: ['Installation', 'Install'],
  shot: ['Capture', 'Screenshot'], lbPrev: ['Capture précédente', 'Previous screenshot'], lbNext: ['Capture suivante', 'Next screenshot'], lbClose: ['Fermer', 'Close'],
  info: ['Infos', 'Info'], ver: ['Version', 'Version'], upd: ['Mise à jour', 'Updated'], game: ['Jeu', 'Game'], langs: ['Langues', 'Languages'],
  size: ['Taille', 'Size'], lic: ['Licence', 'License'], latest: ['Dernière', 'Latest'],
  cmds: ['Commandes', 'Commands'], dlstart: ['Téléchargement de', 'Downloading'], cat_all: ['Tout', 'All'],
  wip: ['En préparation. Reviens bientôt !', 'In progress. Come back soon!'], wipShort: ['En préparation', 'In progress'],
  instShort: ['Extrais le zip dans <code>Interface\\AddOns</code>, puis tape <code>/reload</code> en jeu.', 'Extract the zip into <code>Interface\\AddOns</code>, then type <code>/reload</code> in game.'],
  fullGuide: ['Guide complet', 'Full guide'], hashHint: ['Empreinte du zip, pour vérifier le téléchargement.', 'Zip fingerprint, to check the download.'],
  relPage: ['Page de la version sur GitHub', 'Release page on GitHub'],
  notFound: ['Addon introuvable.', 'Addon not found.'],
  loadErr: ['Impossible de lire la liste des addons.', 'Could not read the addon list.'],
  fileErr: ['Ouvert en fichier local, le navigateur bloque la lecture de addons.json. Lance un petit serveur (voir docs/deploy.md).',
            'Opened as a local file, the browser blocks reading addons.json. Start a small local server (see docs/deploy.md).'],
  find: ['Rechercher', 'Search'], close: ['Fermer', 'Close'], rep: ['Signaler un problème', 'Report a problem'],
};
const t = k => { const v = T[k]; return v ? v[L === 'fr' ? 0 : 1] : k; };
/* Un texte du manifeste : {fr, en} (repli sur l'autre langue) ou une chaîne. */
const P = o => (o == null ? '' : typeof o === 'string' || Array.isArray(o) ? o : (o[L] ?? o.fr ?? o.en ?? ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* Seulement https:// ou un chemin relatif sans « : » ni « / » ou « \ » en tête (pas de javascript:, data:, //autre-site…). */
const safeUrl = u => { u = String(u || '').trim(); return /^https:\/\//i.test(u) || (u && !u.includes(':') && !/^[\\/]/.test(u)) ? u : '#'; };
/* Image : chemin relatif encodé morceau par morceau (espaces, accents dans un nom de capture). */
const imgUrl = u => { const s = safeUrl(u); return s === '#' || /^https:/i.test(s) ? s : s.split('/').map(encodeURIComponent).join('/'); };
/* Captures d'un addon (champ « captures », rempli par l'Action captures.yml) : miniature, sinon l'image. */
const shotsOf = a => (Array.isArray(a.captures) ? a.captures.filter(s => s && s.src && safeUrl(s.src) !== '#') : []);
const miniOf = s => imgUrl(s.mini && safeUrl(s.mini) !== '#' ? s.mini : s.src);
/* Image de la carte : « carte.* » ou « 00-… », sinon la première capture. Moins de 800 px de large
   à l'origine = trop petite pour rester nette : pas d'image sur la carte (seulement dans la galerie). */
const CARTE_MIN = 800;
const nomShot = s => String(s.src).split('/').pop().toLowerCase();
function carteShot(a) {
  const l = shotsOf(a);
  const s = l.find(x => /^carte\./.test(nomShot(x))) || l.find(x => nomShot(x).startsWith('00-')) || l[0];
  return s && Number.isInteger(s.largeur) && s.largeur >= CARTE_MIN ? s : null;
}
const dimAttr = s => (Number.isInteger(s.largeur) && Number.isInteger(s.hauteur) && s.largeur > 0 && s.hauteur > 0 ? ` width="${s.largeur}" height="${s.hauteur}"` : '');

/* ---------- noms affichés : [français, anglais] sans « TTG » ; un id absent garde le « nom » de addons.json ---------- */
const NOMS = {
  TTG_Bags: ['Sacs', 'Bags'], TTG_Chat: ['Chat', 'Chat'], TTG_ActionBars: ['Barres d\'action', 'Action Bars'],
  TTG_InfoBar: ['Barre d\'infos', 'Info Bar'], TTG_Compagnon: ['Compagnon', 'Companion'], TTG_Plaques: ['Plaques de nom', 'Nameplates'],
  TTG_SuiviQuetes: ['Suivi de quêtes', 'Quest Tracker'], TTG_Carte: ['Carte', 'World Map'], TTG_CastBar: ['Barre de cast', 'Cast Bar'],
  TTG_ExpBar: ['Barre d\'expérience', 'XP Bar'], TTG_Minimap: ['Minicarte', 'Minimap'],
};
const a1 = (o, k) => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null);   // jamais « constructor » & cie
const nomCourt = a => { const n = a1(NOMS, a.id); return n ? n[L === 'fr' ? 0 : 1] : String(a.nom || a.id); };
const nom = a => (a1(NOMS, a.id) ? 'TTG ' : '') + nomCourt(a);

/* ---------- dessins ---------- */
/* Icône de chaque addon, par id (deux tons : la classe « a » est à moitié transparente). */
const ICONES = {
  TTG_Bags: '<path class="a" d="M5.3 8.5h13.4a1.5 1.5 0 011.5 1.3l.9 8.4a2.5 2.5 0 01-2.5 2.8H5.4a2.5 2.5 0 01-2.5-2.8l.9-8.4a1.5 1.5 0 011.5-1.3z"/><path d="M7.5 8.5V7a4.5 4.5 0 019 0v1.5h-2V7a2.5 2.5 0 00-5 0v1.5zM9 12.5h6a1.1 1.1 0 010 2.2H9a1.1 1.1 0 010-2.2z"/>',
  TTG_Chat: '<path class="a" d="M9.5 3H18a3 3 0 013 3v5.5a3 3 0 01-3 3h-.3V11a4 4 0 00-4-4H6.5V6a3 3 0 013-3z"/><path d="M5.5 8.5h7.7a2.5 2.5 0 012.5 2.5v5a2.5 2.5 0 01-2.5 2.5H9.5l-3.2 2.6a.8.8 0 01-1.3-.6v-2a2.5 2.5 0 01-2-2.5v-5a2.5 2.5 0 012.5-2.5z"/>',
  TTG_ActionBars: '<g stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M12 2.7l3.5 2v4L12 10.7l-3.5-2v-4z"/><path class="a" d="M7.2 12l3.5 2v4l-3.5 2-3.5-2v-4zM16.8 12l3.5 2v4l-3.5 2-3.5-2v-4z"/></g>',
  TTG_InfoBar: '<path class="a" d="M6 4h12a3 3 0 013 3v7H3V7a3 3 0 013-3z"/><path d="M3 15.5h18V17a3 3 0 01-3 3H6a3 3 0 01-3-3z"/>',
  TTG_Compagnon: '<path fill-rule="evenodd" d="M12 2.5c4 0 6.8 5.1 6.8 10 0 5-2.8 8.5-6.8 8.5s-6.8-3.5-6.8-8.5c0-4.9 2.8-10 6.8-10zM9.5 10.7c-.7 0-1.2.85-1.2 1.9s.5 1.9 1.2 1.9 1.2-.85 1.2-1.9-.5-1.9-1.2-1.9zm5 0c-.7 0-1.2.85-1.2 1.9s.5 1.9 1.2 1.9 1.2-.85 1.2-1.9-.5-1.9-1.2-1.9z"/><circle class="a" cx="2.9" cy="15" r="1.5"/><circle class="a" cx="21.1" cy="15" r="1.5"/>',
  TTG_Plaques: '<rect class="a" x="2.5" y="9" width="19" height="6" rx="3"/><path d="M5.5 9H13v6H5.5a3 3 0 010-6zM12 21.5l-2.8-3.5h5.6z"/><rect class="a" x="6.5" y="4" width="11" height="2.3" rx="1.15"/>',
  TTG_SuiviQuetes: '<rect class="a" x="10" y="4.8" width="11" height="2.4" rx="1.2"/><rect class="a" x="10" y="10.8" width="11" height="2.4" rx="1.2"/><rect class="a" x="10" y="16.8" width="7.5" height="2.4" rx="1.2"/><circle cx="5.3" cy="6" r="2.3"/><circle cx="5.3" cy="12" r="2.3"/><circle class="a" cx="5.3" cy="18" r="2.3"/>',
  TTG_Carte: '<g stroke="currentColor" stroke-width=".8" stroke-linejoin="round"><path class="a" d="M3 6.5l5-2.3v13.3l-5 2.3zM16 6.5l5-2.3v13.3l-5 2.3z"/><path d="M9.5 4.2l5 2.3v13.3l-5-2.3z"/></g>',
  TTG_CastBar: '<rect class="a" x="2.5" y="8.5" width="19" height="7" rx="3.5"/><path d="M6 8.5h6v7H6a3.5 3.5 0 010-7z"/><rect x="13" y="5" width="2.2" height="14" rx="1.1"/>',
  TTG_ExpBar: '<rect class="a" x="2.5" y="16.3" width="19" height="4.7" rx="2.35"/><path d="M4.85 16.3H14V21H4.85a2.35 2.35 0 010-4.7z"/><path d="M12 2.5l5.3 5.3-1.6 1.6L12 5.7 8.3 9.4 6.7 7.8z"/><path class="a" d="M12 7.3l5.3 5.3-1.6 1.6-3.7-3.7-3.7 3.7-1.6-1.6z"/>',
  TTG_Minimap: '<path class="a" stroke="currentColor" stroke-width="1" stroke-linejoin="round" d="M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3z"/><path d="M12 6l4.3 11.3L12 14.9l-4.3 2.4z"/>',
};
/* Petits dessins au trait de l'interface. */
const TRAITS = {
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  loupe: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  down: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  droite: '<path d="M9 5l7 7-7 7"/>',
  gauche: '<path d="M15 5l-7 7 7 7"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  copier: '<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>',
  bas: '<path d="M6 9l6 6 6-6"/>',
  home: '<path d="M4 11l8-7 8 7v9H4z"/>',
  grid: '<path d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z"/>',
  lien: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
};
/* Dessins pleins : boutons de sorts, objets, blocs de l'accueil. */
const DESSINS = {
  sword: '<path d="M20.5 3.5l-.8 4.6-8.3 8.3-3.8-3.8 8.3-8.3z"/><path class="a" d="M5.5 12.2l6.3 6.3-1.5 1.5-2.3-1.3-2.7 2.7-2.7-2.7L5.3 16 4 13.7z"/>',
  fire: '<path class="a" d="M12.5 2c.8 4 5.5 5.6 5.5 11.3A6.2 6.2 0 0112 20a6.2 6.2 0 01-6-6.7c0-3 1.7-4.3 2.4-6.3 1.2.6 1.7 1.5 1.9 2.5C12 7.5 12.8 5 12.5 2z"/><path d="M12.2 11c.4 2 2.6 2.7 2.6 5.2A2.8 2.8 0 0112 19a2.8 2.8 0 01-2.8-2.9c0-2.2 2.3-2.8 3-5.1z"/>',
  ice: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>',
  shield: '<path class="a" d="M12 2.5l8 3v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10v-6z"/><path d="M12 2.5v19c-4.6-1.5-8-5-8-10v-6z"/>',
  bolt: '<path d="M13.5 2L5 13.5h6L9.5 22 19 10h-6.2z"/>',
  moon: '<path d="M14.5 3a9.2 9.2 0 106.3 13A8 8 0 0114.5 3z"/>',
  leaf: '<path class="a" d="M20.5 3.5C10 3 4 7.5 4 14c0 2.2 1 4.2 2.5 5.3C14.5 20.5 21 15 20.5 3.5z"/><path d="M15.5 8.5C10.5 11 6.5 15 4 21l1.8.5C8 16.5 11 12.5 15.5 8.5z"/>',
  star: '<path d="M12 2.5l2.7 6.2 6.8.6-5.1 4.5 1.5 6.7L12 17l-5.9 3.5 1.5-6.7-5.1-4.5 6.8-.6z"/>',
  drop: '<path class="a" d="M12 2.5c3.5 4.6 6.5 7.8 6.5 11.8a6.5 6.5 0 01-13 0C5.5 10.3 8.5 7.1 12 2.5z"/><path d="M8 14a4 4 0 004 4v1.8A5.8 5.8 0 016.2 14z"/>',
  eye: '<path class="a" d="M12 5.5c5 0 8.5 3.8 10 6.5-1.5 2.7-5 6.5-10 6.5S3.5 14.7 2 12c1.5-2.7 5-6.5 10-6.5z"/><circle cx="12" cy="12" r="3.3"/>',
  heart: '<path d="M12 20.5S3 15.3 3 9.2A4.7 4.7 0 0112 7a4.7 4.7 0 019 2.2c0 6.1-9 11.3-9 11.3z"/>',
  arrow: '<path d="M21 3l-2 7-1.8-1.8L8 17.4l-1.4-1.4 9.2-9.2L14 5z"/><path class="a" d="M6.5 13.5l4 4L7 21l-1-3-3-1z"/>',
  flask: '<path d="M9 2.5h6v2H9z"/><path class="a" d="M10 4.5h4v5l5 8.5a2.5 2.5 0 01-2.2 3.7H7.2A2.5 2.5 0 015 18l5-8.5z"/><path d="M7.5 15h9l2 3.5c.7 1.3-.2 3.2-1.7 3.2H7.2c-1.5 0-2.4-1.9-1.7-3.2z"/>',
  book: '<path class="a" d="M5 4a2 2 0 012-2h12v16H7a2 2 0 00-2 2z"/><path d="M5 20a2 2 0 012-2h12v4H7a2 2 0 01-2-2zM9 6h7v2H9z"/>',
  gem: '<path class="a" d="M7 4h10l4.5 6L12 21 2.5 10z"/><path d="M8.5 10h7L12 21z"/>',
  ore: '<path class="a" d="M4 13l5-7 7 1 5 7-4 6H7z"/><path d="M9 6l3 6-5 8-3-7z"/>',
  pick: '<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><path class="a" d="M15 3.5h3.5a2 2 0 012 2V9a2 2 0 01-2 2H15a2 2 0 01-2-2V5.5a2 2 0 012-2zM5.5 13H9a2 2 0 012 2v3.5a2 2 0 01-2 2H5.5a2 2 0 01-2-2V15a2 2 0 012-2zM15 13h3.5a2 2 0 012 2v3.5a2 2 0 01-2 2H15a2 2 0 01-2-2V15a2 2 0 012-2z"/>',
  safe: '<path class="a" d="M12 2.5l8 3v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10v-6z"/><path d="M16.8 9.3l-5.9 5.9-3.2-3.2 1.3-1.3 1.9 1.9 4.6-4.6z"/>',
};
/* Clé « icône » de addons.json : pour un addon absent de ICONES. */
const CLES = {
  bags: '<path d="M6 8.5h12l1.6 11.5H4.4z" fill="currentColor"/><path d="M9 8.5a3 3 0 016 0" stroke="currentColor" stroke-width="2" fill="none"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z" fill="currentColor"/><path d="M8 9h8M8 12h5" stroke="rgba(0,0,0,.35)" stroke-width="1.6" stroke-linecap="round"/>',
  bar: '<rect x="2" y="9" width="20" height="6" rx="2" fill="currentColor"/><path d="M7 9v6M12 9v6M17 9v6" stroke="rgba(0,0,0,.35)" stroke-width="1.4"/>',
  info: '<rect x="2" y="15" width="20" height="5" rx="2" fill="currentColor"/><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 6v2l1.5 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  egg: '<path d="M12 3c4 0 6.5 5 6.5 9.5S16 21 12 21s-6.5-4-6.5-8.5S8 3 12 3z" fill="currentColor"/><ellipse cx="10" cy="12" rx="1" ry="1.4" fill="#222"/><ellipse cx="14" cy="12" rx="1" ry="1.4" fill="#222"/>',
  plate: '<rect x="3" y="8" width="18" height="5" rx="2" fill="currentColor"/><rect x="3" y="15" width="11" height="3" rx="1.5" fill="currentColor" opacity=".6"/><path d="M12 3l1.5 3h-3z" fill="currentColor"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="currentColor"/><path d="M9 4v14M15 6v14" stroke="rgba(0,0,0,.3)" stroke-width="1.4"/>',
  cast: '<rect x="2" y="9" width="20" height="6" rx="3" fill="currentColor" opacity=".35"/><rect x="2" y="9" width="13" height="6" rx="3" fill="currentColor"/>',
};
const plein = p => `<svg class="d" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const des = k => plein(DESSINS[k]);
const I = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${TRAITS[k]}</svg>`;
const color = a => (/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(a.couleur || '') ? a.couleur : '#DEB870');
/* Tuile d'un addon : son dessin, sinon l'icône de addons.json, sinon sa première lettre. */
function tuile(a, cls = 'f') {
  const k = a['icône'];
  let inner;
  if (a1(ICONES, a.id)) inner = plein(ICONES[a.id]);
  else if (k && a1(CLES, k)) inner = `<svg class="d k" viewBox="0 0 24 24" aria-hidden="true">${CLES[k]}</svg>`;
  else if (k && /\.(png|svg|jpe?g|webp)$/i.test(k)) inner = `<img alt="" width="24" height="24" src="${esc(imgUrl(k))}">`;
  else inner = `<b>${esc(String(a.nom || a.id || '?').replace(/^TTG_/, '').charAt(0).toUpperCase())}</b>`;
  return `<span class="io ${cls}" style="--c:${color(a)}">${inner}</span>`;
}
const tuileOr = k => `<span class="io f">${des(k)}</span>`;
const ico = a => tuile(a);

/* ---------- formats ---------- */
function fmtDate(iso, long) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return esc(iso || '—');
  const d = new Date(+m[1], +m[2] - 1, +m[3]);   // date locale : pas de décalage de fuseau
  return d.toLocaleDateString(L === 'fr' ? 'fr-FR' : 'en-GB', long ? { day: 'numeric', month: 'long', year: 'numeric' } : undefined);
}
function fmtSize(n) {
  if (typeof n !== 'number' || !isFinite(n) || n < 0) return '—';
  const u = L === 'fr' ? ['o', 'Ko', 'Mo'] : ['B', 'KB', 'MB'];
  if (n < 1024) return n + ' ' + u[0];
  if (n < 1048576) return Math.round(n / 1024) + ' ' + u[1];
  const v = (n / 1048576).toFixed(1);
  return (L === 'fr' ? v.replace('.', ',') : v) + ' ' + u[2];
}
const GAMES = { retail: ['Retail', 'b'], forever: ['WoW Forever', 'g'] };
const gameTags = jeux => (Array.isArray(jeux) ? jeux : []).map(j => GAMES[j] ? `<span class="tag ${GAMES[j][1]}">${GAMES[j][0]}</span>` : `<span class="tag">${esc(j)}</span>`).join('');
const gameText = jeux => (Array.isArray(jeux) && jeux.length ? jeux.map(j => (GAMES[j] ? GAMES[j][0] : j)).map(esc).join(' · ') : '—');
const langText = a => (Array.isArray(a.langues) && a.langues.length ? a.langues.map(x => esc(String(x).toUpperCase())).join(' · ') : '—');

/* ---------- données ---------- */
let DATA = null;
const addons = () => (DATA && Array.isArray(DATA.addons) ? DATA.addons.filter(a => a && a.id) : []);
const catLabel = k => esc(P(((DATA && DATA['catégories']) || {})[k]) || k || '');
/* Publié = une version en ligne. « status »: "soon" (ou pas de latest) = à venir : ni version, ni lien. */
const published = a => a.status !== 'soon' && !!(a.latest && a.latest.version);
/* « 8 addons, dont 1 disponible » / « 8 addons, 1 available » — accord : 0 et 1 au singulier en français. */
function countLabel(total, avail) {
  if (L === 'fr') return (total > 1 ? 'addons' : 'addon') + ', dont ' + avail + (avail > 1 ? ' disponibles' : ' disponible');
  return (total === 1 ? 'addon' : 'addons') + ', ' + avail + ' available';
}
const byDate = (x, y) => String((y.latest || {}).date || '').localeCompare(String((x.latest || {}).date || ''));
const ficheUrl = a => 'addon.html?id=' + encodeURIComponent(a.id);
/* Sans accents ni majuscules : « quete » trouve « Quête ». */
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function haystack(a) {
  const f = a.fonctions || {}, c = (((DATA && DATA['catégories']) || {})[a['catégorie']]) || {}, r = a['résumé'] || {};
  return norm([a.id, a.nom, ...(a1(NOMS, a.id) || []).map(n => 'TTG ' + n), typeof r === 'string' ? r : [r.fr, r.en].join(' '), c.fr, c.en,
    ...['fr', 'en'].flatMap(l => (Array.isArray(f[l]) ? f[l] : []).map(x => (x.titre || '') + ' ' + (x.texte || '')))].join(' '));
}
const trouve = (a, mots) => { const h = haystack(a); return mots.every(m => h.includes(m)); };
const motsDe = s => norm(s).split(/\s+/).filter(Boolean);

function card(a) {
  const v = published(a) ? `<span class="ver">v${esc(a.latest.version)}</span>` : `<span class="soon">${t('soon')}</span>`;
  const s = carteShot(a);
  // Image ENTIÈRE (contain) posée sur un fond flou de la même image : jamais coupée ni agrandie.
  const img = s ? `<div class="adimg"><img class="adbg" aria-hidden="true" loading="lazy" decoding="async" alt="" src="${esc(miniOf(s))}"><img class="adfg" loading="lazy" decoding="async" alt="" src="${esc(miniOf(s))}"></div>` : '';
  return `<a class="ad${s ? ' has-shot' : ''}" href="${ficheUrl(a)}" data-id="${esc(a.id)}">${img}${ico(a)}
  <div><h3>${esc(nom(a))}</h3><p>${esc(P(a['résumé']))}</p><div class="tags"><span class="tag a">${catLabel(a['catégorie'])}</span>${gameTags((a.latest || {}).jeux)}${Array.isArray(a.langues) && a.langues.length ? `<span class="tag">${langText(a)}</span>` : ''}</div></div>${v}</a>`;
}

/* ---------- GUILDARKS Updater (bloc « updater » de addons.json, rempli par l'Action) ---------- */
/* Seulement une version x.y.z et l'adresse exacte de sa Release : sinon le bouton reste « Bientôt ». */
function updater() {
  const u = DATA && DATA.updater;
  if (!u || typeof u !== 'object') return null;
  const v = String(u.version || '');
  if (!/^\d+\.\d+\.\d+$/.test(v)) return null;
  return u.url === `${REPO}/releases/download/Updater-${v}/GUILDARKS-Updater-${v}-setup.exe` ? u : null;
}
function renderUpdater() {
  const u = updater();
  $$('.upd').forEach(b => {
    b.querySelector('.updL').textContent = t('updDl');
    b.querySelector('.updV').textContent = u ? `v${u.version} · ${fmtSize(u.taille)} · Windows` : t('soon');
    b.classList.toggle('off', !u);
    if (u) {
      b.href = u.url; b.setAttribute('download', ''); b.dataset.name = 'GUILDARKS Updater ' + u.version; b.removeAttribute('aria-disabled');
    } else {
      b.removeAttribute('href'); b.removeAttribute('download'); delete b.dataset.name; b.setAttribute('aria-disabled', 'true');
    }
  });
  const s = $('#updSha');
  if (s) s.textContent = u && /^[0-9a-f]{64}$/i.test(String(u.sha256 || '')) ? u.sha256 : '—';
}

/* ---------- accueil ---------- */
function renderHome() {
  const list = addons().filter(published).sort(byDate);
  const soon = addons().filter(a => !published(a));
  $('#stN').textContent = addons().length;
  $('#stL').textContent = countLabel(addons().length, list.length);
  $('#kick').innerHTML = list.length ? `<i></i><span>${t('kick_new')} ${esc(nom(list[0]))} ${esc(list[0].latest.version)}</span>` : '';
  $('#featGrid').innerHTML = list.concat(soon).slice(0, 6).map(card).join('');
  // Toujours 3 cartes : les publiés d'abord (les plus récents), complétés par des « à venir ».
  $('#heroart').innerHTML = list.concat(soon).slice(0, 3).map((a, i) => { const pub = published(a); return `<div class="card c${i + 1}"><div style="display:flex;gap:10px;align-items:center">${ico(a)}<div><b class="oz" style="color:var(--t-hi);font-weight:500">${esc(nom(a))}</b><div style="font-size:12px;color:var(--t-lo)">${pub ? 'v' + esc(a.latest.version) : t('soon')}</div></div></div><div class="bar"><i style="width:${pub ? 60 + i * 12 : 18 + i * 8}%"></i></div><div class="bar2"></div></div>`; }).join('');
}

/* ---------- liste ---------- */
let cat = params.get('cat') || 'all';
function renderList() {
  const all = addons().slice().sort((x, y) => (published(y) - published(x)) || byDate(x, y));
  const used = new Set(all.map(a => a['catégorie']));
  const keys = Object.keys((DATA && DATA['catégories']) || {}).filter(k => used.has(k));
  if (cat !== 'all' && !keys.includes(cat)) cat = 'all';
  $('#cats').innerHTML = ['all', ...keys].map(k => `<button class="chip${k === cat ? ' on' : ''}" data-c="${esc(k)}" aria-pressed="${k === cat}">${k === 'all' ? t('cat_all') : catLabel(k)}</button>`).join('');
  $('#allGrid').innerHTML = all.map(card).join('');
  filter();
}
const champ = $('#q');
if (champ) { champ.value = params.get('q') || ''; champ.addEventListener('input', filter); }
function filter() {
  const q = $('#q').value.trim();
  const mots = motsDe(q);
  let n = 0;
  $$('#allGrid .ad').forEach(el => {
    const a = addons().find(x => x.id === el.dataset.id);
    const ok = !!a && (cat === 'all' || a['catégorie'] === cat) && trouve(a, mots);
    el.hidden = !ok; if (ok) n++;
  });
  $('#empty').hidden = n > 0;
  const u = new URL(location.href);
  q ? u.searchParams.set('q', q) : u.searchParams.delete('q');
  cat !== 'all' ? u.searchParams.set('cat', cat) : u.searchParams.delete('cat');
  try { history.replaceState(null, '', u.pathname + u.search); } catch (e) {}
}

/* ---------- fiche ---------- */
let tab = 'desc';
function renderAddon() {
  const id = params.get('id');
  const a = addons().find(x => x.id === id);
  const el = $('#detail');
  if (!a) {
    document.title = t('notFound') + ' — GUILDARKS';
    el.innerHTML = `<a class="back" href="addons.html">← ${t('back')}</a><div class="err">${t('notFound')}</div>`;
    return;
  }
  document.title = nom(a) + ' — GUILDARKS Addons';
  const lt = a.latest || {};
  const pub = published(a);
  const zip = pub ? `${a.id}-${lt.version}.zip` : '';
  const feats = Array.isArray(P(a.fonctions)) ? P(a.fonctions) : [];
  const cmds = Array.isArray(a.commandes) ? a.commandes : [];
  const shots = shotsOf(a);
  LB.list = shots.map((s, i) => ({ src: imgUrl(s.src), leg: P(s['légende']) || '', cap: P(s['légende']) || (t('shot') + ' ' + (i + 1)) }));
  const rels = (pub ? [lt] : []).concat(Array.isArray(a.history) ? a.history : []).filter(r => r && r.version);
  if ((tab === 'shots' && !shots.length) || (!pub && (tab === 'rel' || tab === 'inst'))) tab = 'desc';
  const tabBtn = (k, label) => `<button class="${tab === k ? 'on' : ''}" data-t="${k}" role="tab" aria-selected="${tab === k}">${t(label)}</button>`;
  const news = r => { const n = P(r['nouveautés']); return (Array.isArray(n) ? n : n ? [n] : []).map(x => `<li>${esc(x)}</li>`).join(''); };
  const relTag = pub ? `${a.id}-${lt.version}` : '';

  el.innerHTML = `<a class="back" href="addons.html">← ${t('back')}</a>
  <div class="dhead">${ico(a)}<div style="flex:1"><h1>${esc(nom(a))}</h1><p>${esc(P(a['résumé']))}</p><div class="tags"><span class="tag a">${catLabel(a['catégorie'])}</span>${gameTags(lt.jeux)}${Array.isArray(a.langues) && a.langues.length ? `<span class="tag">${langText(a)}</span>` : ''}</div></div>
   <div class="dl">${pub ? `<a class="btn gold" id="dlBtn" href="${esc(safeUrl(lt.url))}" download data-name="${esc(zip)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>${t('dl')} v${esc(lt.version)}</a><small>${esc(zip)} · ${fmtSize(lt.taille)}</small>` : `<span class="btn" style="cursor:default">${t('soon')}</span>`}</div></div>
  <div class="cols"><div>
   <div class="tabs" id="tabs" role="tablist">${tabBtn('desc', 'tab_desc')}${shots.length ? tabBtn('shots', 'tab_shots') : ''}${pub ? tabBtn('rel', 'tab_rel') + tabBtn('inst', 'tab_inst') : ''}<span class="ink" id="ink"></span></div>
   <div class="tp${tab === 'desc' ? ' on' : ''}" id="tp-desc"><p style="font-size:16px;color:var(--t);margin-top:0">${esc(P(a['résumé']))}</p>
     <div class="feat">${feats.map(f => `<div><i>${esc(f.emoji || '•')}</i><span><b>${esc(f.titre)}</b><small>${esc(f.texte)}</small></span></div>`).join('') || (pub ? '' : `<div><i>🛠️</i><span>${t('wip')}</span></div>`)}</div>
     ${cmds.length ? `<h4 class="oz h4">${t('cmds').toUpperCase()}</h4><div class="rel">${cmds.map(c => `<div class="row cmd"><code>${esc(c.commande)}</code><span style="color:var(--t-mid)">${esc(P(c))}</span></div>`).join('')}</div>` : ''}</div>
   ${shots.length ? `<div class="tp${tab === 'shots' ? ' on' : ''}" id="tp-shots"><div class="shots">${shots.map((s, i) => `<button class="shot" data-n="${i}" aria-label="${esc(LB.list[i].cap)}"><img loading="lazy" decoding="async" alt=""${dimAttr(s)} src="${esc(miniOf(s))}">${P(s['légende']) ? `<span>${esc(P(s['légende']))}</span>` : ''}</button>`).join('')}</div></div>` : ''}
   <div class="tp${tab === 'rel' ? ' on' : ''}" id="tp-rel"><div class="rel">${rels.map((r, i) => `<div class="row"><div><b>v${esc(r.version)}</b> ${i === 0 && pub ? `<span class="tag g" style="margin-left:6px">${t('latest')}</span>` : ''}<small>${fmtDate(r.date, true)} · ${fmtSize(r.taille)}</small><ul>${news(r)}</ul></div><span class="tags">${gameTags(r.jeux)}</span><a class="mini" href="${esc(safeUrl(r.url))}" download data-name="${esc(a.id + '-' + r.version + '.zip')}">⬇ zip</a></div>`).join('') || `<div class="row">—</div>`}</div></div>
   <div class="tp${tab === 'inst' ? ' on' : ''}" id="tp-inst"><p style="margin-top:0">${t('instShort')}</p><p><a href="install.html" style="color:var(--accent)">${t('fullGuide')} →</a></p></div>
  </div>
  <aside class="side"><div class="box"><h4>${t('info')}</h4>
    <div class="kv"><span>${t('ver')}</span><b>${pub ? esc(lt.version) : t('wipShort')}</b></div><div class="kv"><span>${t('upd')}</span><b>${pub ? fmtDate(lt.date) : '—'}</b></div>
    <div class="kv"><span>${t('game')}</span><b>${gameText(lt.jeux)}</b></div><div class="kv"><span>${t('langs')}</span><b>${langText(a)}</b></div>
    <div class="kv"><span>${t('size')}</span><b>${pub ? fmtSize(lt.taille) : '—'}</b></div><div class="kv"><span>${t('lic')}</span><b>${esc(P(a.licence) || '© GUILDARKS')}</b></div></div>
   ${pub && lt.sha256 ? `<div class="box"><h4>SHA-256</h4><p>${t('hashHint')}</p><p class="hash" id="sha">${esc(lt.sha256)}</p><div class="copy"><button class="mini" data-copy="sha">${t('copy')}</button></div></div>` : ''}
   ${pub ? `<div class="box"><h4>GitHub</h4><a class="mini" href="${REPO}/releases/tag/${encodeURIComponent(relTag)}" rel="noopener">↗ ${t('relPage')}</a></div>` : ''}
  </aside></div>`;
  requestAnimationFrame(moveInk);
  mountComments(a);
}

/* ---------- commentaires : giscus, une Discussion GitHub par addon (clé = id) ---------- */
/* Chargé UNE fois par page ; au changement de langue, on prévient l'iframe au lieu de la recréer. */
const GISCUS = { repo: 'guildarks/addons', 'repo-id': 'R_kgDOWa3cAw', category: 'Announcements', 'category-id': 'DIC_kwDOWa3cA84DOAwo' };
function mountComments(a) {
  const box = $('#comments'); if (!box) return;
  box.hidden = false;
  // Formulaire sans compte (Tally) : addon et version pré-remplis par ses champs cachés « addon » et « version ».
  const rep = $('#cmRep');
  if (rep && REPORT_URL) {
    const u = new URL(REPORT_URL);
    u.searchParams.set('addon', a.id); u.searchParams.set('version', (a.latest && a.latest.version) || '');
    $('#cmRepBtn').href = u.href; rep.hidden = false;
  }
  const fr = box.querySelector('iframe.giscus-frame');
  if (fr) { fr.contentWindow.postMessage({ giscus: { setConfig: { lang: L } } }, 'https://giscus.app'); return; }
  if (box.querySelector('script[data-repo]')) return;
  // Thème doré servi par le site (CORS ouvert sur GitHub Pages) ; en local (file://), thème sombre de giscus.
  const theme = location.protocol === 'https:' ? new URL('assets/giscus.css', location.href).href : 'transparent_dark';
  const s = document.createElement('script');
  s.src = 'https://giscus.app/client.js'; s.async = true; s.crossOrigin = 'anonymous';
  Object.entries(Object.assign({}, GISCUS, { mapping: 'specific', term: a.id, strict: '1', 'reactions-enabled': '1',
    'emit-metadata': '0', 'input-position': 'top', theme, lang: L, loading: 'lazy' })).forEach(([k, v]) => s.setAttribute('data-' + k, v));
  box.appendChild(s);
}
function moveInk() { const b = $('#tabs .on'), ink = $('#ink'); if (!b || !ink) return; ink.style.left = b.offsetLeft + 'px'; ink.style.width = b.offsetWidth + 'px'; }

/* ---------- galerie : grande image, flèches ← →, Échap ---------- */
const LB = { list: [], i: 0, back: null };
function lbShow() {
  const it = LB.list[LB.i]; if (!it) return;
  const img = $('#lbImg');
  img.src = it.src; img.alt = it.cap;
  // Légende écrite, sinon seulement la position (« 2 / 5 ») : pas de « Capture 2 — 2 / 5 ».
  const pos = LB.list.length > 1 ? `${LB.i + 1} / ${LB.list.length}` : '';
  $('#lbCap').textContent = it.leg ? it.leg + (pos ? ' — ' + pos : '') : pos;
  $$('#lb .lbn').forEach(b => { b.hidden = LB.list.length < 2; });
  // Les voisines sont chargées d'avance : la flèche affiche tout de suite.
  [1, -1].forEach(d => { const n = LB.list[(LB.i + d + LB.list.length) % LB.list.length]; if (n) new Image().src = n.src; });
}
function lbOpen(i) {
  if (!LB.list.length || !$('#lb')) return;
  LB.i = Math.min(Math.max(i, 0), LB.list.length - 1); LB.back = document.activeElement;
  $('#lbPrev').setAttribute('aria-label', t('lbPrev')); $('#lbNext').setAttribute('aria-label', t('lbNext')); $('#lbClose').setAttribute('aria-label', t('lbClose'));
  lbShow(); $('#lb').classList.add('on'); $('#lb').setAttribute('aria-hidden', 'false'); $('#lbClose').focus();
}
function lbClose() {
  const lb = $('#lb'); if (!lb || !lb.classList.contains('on')) return;
  lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true');
  if (LB.back && LB.back.focus) LB.back.focus();
}
const lbGo = d => { LB.i = (LB.i + d + LB.list.length) % LB.list.length; lbShow(); };

/* ---------- interactions des anciennes pages (remplacées aux étapes 2 à 4) ---------- */
document.addEventListener('click', e => {
  const tb = e.target.closest('#tabs button');
  if (tb) {
    tab = tb.dataset.t;
    $$('#tabs button').forEach(x => { x.classList.toggle('on', x === tb); x.setAttribute('aria-selected', x === tb); });
    $$('.tp').forEach(p => p.classList.toggle('on', p.id === 'tp-' + tab));
    moveInk();
  }
  const ch = e.target.closest('#cats .chip');
  if (ch) { cat = ch.dataset.c; $$('#cats .chip').forEach(x => { x.classList.toggle('on', x === ch); x.setAttribute('aria-pressed', x === ch); }); filter(); }
  const s = e.target.closest('.shot');
  if (s) { lbOpen(+s.dataset.n || 0); return; }
  if (e.target.closest('#lbPrev')) { lbGo(-1); return; }
  if (e.target.closest('#lbNext')) { lbGo(1); return; }
  if (e.target.closest('#lb') && !e.target.closest('#lbImg')) { lbClose(); return; }
});
document.addEventListener('keydown', e => {
  const lb = $('#lb'); if (dlg.open || !lb || !lb.classList.contains('on')) return;
  if (e.key === 'Escape') lbClose();
  else if (e.key === 'ArrowLeft' && LB.list.length > 1) { e.preventDefault(); lbGo(-1); }
  else if (e.key === 'ArrowRight' && LB.list.length > 1) { e.preventDefault(); lbGo(1); }
  else if (e.key === 'Tab') {   // le focus reste dans la visionneuse (fenêtre modale)
    const f = $$('#lb button:not([hidden])'); if (!f.length) return;
    const i = f.indexOf(document.activeElement);
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});
addEventListener('resize', moveInk);

/* ---------- fenêtre commune : <dialog> natif (le navigateur garde le focus dedans et le rend à la fermeture) ---------- */
const dlg = document.createElement('dialog');
dlg.className = 'ov';
dlg.innerHTML = '<div id="ovc"></div><div class="toast" role="status"></div>';
document.body.append(dlg);
let ovTouche = null, ovNom = '';
function ouvrir(nomFen, html, { label, touche = null }) {
  fermer();
  $('#ovc').innerHTML = html;
  dlg.setAttribute('aria-label', label); ovTouche = touche; ovNom = nomFen;
  dlg.showModal();
}
function vider() { $('#ovc').innerHTML = ''; $('.toast', dlg).classList.remove('on'); ovTouche = null; ovNom = ''; }
function fermer() { if (dlg.open) { dlg.close(); vider(); } }
dlg.addEventListener('cancel', e => { if (e.target === dlg) { e.preventDefault(); fermer(); } });   // Échap
dlg.addEventListener('close', () => { if (!dlg.open) vider(); });   // fermée par le navigateur lui-même
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.id === 'ovc' || e.target.matches('[data-fond]') || e.target.closest('.xx')) fermer(); });
dlg.addEventListener('keydown', e => { if (ovTouche) ovTouche(e); });
const croix = () => `<button class="xx" type="button" aria-label="${t('close')}">${I('x')}</button>`;

/* ---------- recherche rapide : Ctrl + K, ou le bouton loupe ---------- */
let palRendu = null;   // redessine la liste quand addons.json arrive
function palette() {
  let k = 0, l = [];
  const pages = [['index.html', 'home', 'nav_home'], ['addons.html', 'grid', 'all'], ['install.html', 'down', 'inst']];
  const rendu = () => {
    const mots = motsDe($('#pq').value);
    l = addons().filter(a => trouve(a, mots)).map(a => ({ h: ficheUrl(a), i: tuile(a), n: nom(a), d: P(a['résumé']) }))
      .concat(pages.filter(p => (mots.length || !DATA) && mots.every(m => norm(t(p[2])).includes(m))).map(p => ({ h: p[0], i: `<span class="io f">${I(p[1])}</span>`, n: t(p[2]), d: '' })));
    k = Math.max(0, Math.min(k, l.length - 1));
    $('#pu').innerHTML = l.map((x, j) => `<li role="presentation"><a role="option" id="po${j}" tabindex="-1" aria-selected="${j === k}" class="${j === k ? 'on' : ''}" href="${esc(x.h)}">${x.i}<span><b>${esc(x.n)}</b>${x.d ? `<small>${esc(x.d)}</small>` : ''}</span></a></li>`).join('');
    $('#pn').hidden = l.length > 0;
    const o = $('#pu .on');
    if (o) { $('#pq').setAttribute('aria-activedescendant', o.id); o.scrollIntoView({ block: 'nearest' }); } else $('#pq').removeAttribute('aria-activedescendant');
  };
  ouvrir('pal', `<div class="pl"><label class="fd">${I('loupe')}<input id="pq" type="text" enterkeyhint="go" autofocus autocomplete="off" role="combobox" aria-expanded="true" aria-controls="pu" aria-autocomplete="list" placeholder="${esc(t('ph'))}" aria-label="${esc(t('find'))}"></label><ul id="pu" role="listbox" aria-label="${esc(t('find'))}"></ul><p class="no" id="pn" role="status" hidden>${t('none')}</p></div>`, {
    label: t('find'),
    touche: e => {
      if (e.isComposing) return;
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && l.length) { e.preventDefault(); k = (k + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length; rendu(); }
      else if (e.key === 'Enter' && l[k]) { e.preventDefault(); const h = l[k].h; fermer(); location.href = h; }
    },
  });
  palRendu = rendu;
  $('#pq').addEventListener('input', () => { k = 0; rendu(); });
  $('#pu').addEventListener('click', e => { if (e.target.closest('a') && !e.ctrlKey && !e.metaKey && !e.shiftKey) fermer(); });
  rendu(); $('#pq').focus();
}
$('#kb').addEventListener('click', palette);
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); ovNom === 'pal' ? fermer() : palette(); }
});

/* ---------- messages courts, copie, téléchargement ---------- */
let tt;
function toast(h) {
  const x = dlg.open ? $('.toast', dlg) : $('#toast');   // une fenêtre ouverte passe devant tout le reste
  x.innerHTML = h; x.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => x.classList.remove('on'), 2200);
}
document.addEventListener('click', e => {
  const d = e.target.closest('a[download][data-name]');
  if (d) toast(`${t('dlstart')} <b>${esc(d.dataset.name)}</b>…`);
  const c = e.target.closest('[data-copy]');
  if (c) {
    const src = document.getElementById(c.dataset.copy);
    const ok = () => toast(t('copied')), ko = () => toast(t('copyFail'));
    try { navigator.clipboard.writeText(src ? src.textContent : '').then(ok, ko); } catch (_) { ko(); }
  }
});

/* ---------- passage de la carte à la fiche (View Transitions entre pages ; sans elles, la page s'ouvre normalement) ---------- */
const idDe = u => { try { const x = new URL(u); return /\/addon(\.html)?$/.test(x.pathname) ? x.searchParams.get('id') : null; } catch (e) { return null; } };
const carteDe = id => (id ? $$('#allGrid [data-id], #nw [data-id]').find(x => x.dataset.id === id && !x.hidden) : null);
function relier(c, vt) {
  const im = $('.im', c), io = $('.io', c);
  if (im) im.style.viewTransitionName = 'shot';
  if (io) io.style.viewTransitionName = 'ico';
  const fin = () => [im, io].forEach(x => { if (x) x.style.viewTransitionName = ''; });
  vt.finished.then(fin, fin);
}
addEventListener('pageswap', e => {
  const c = e.viewTransition && e.activation && e.activation.entry && carteDe(idDe(e.activation.entry.url));
  if (c) relier(c, e.viewTransition);
});
addEventListener('pagereveal', e => {
  const act = window.navigation && navigation.activation;
  const c = e.viewTransition && act && act.from && carteDe(idDe(act.from.url));
  if (!c) return;
  if (act.navigationType === 'push') c.scrollIntoView({ block: 'center', behavior: 'instant' });
  relier(c, e.viewTransition);
});

/* ---------- rendu selon la langue ---------- */
function renderPage() {
  if (palRendu && ovNom === 'pal') palRendu();
  if (!DATA) return;
  renderUpdater();
  if (PAGE === 'home') renderHome();
  else if (PAGE === 'addons') renderList();
  else if (PAGE === 'addon') renderAddon();
}
function applyLang() {
  document.documentElement.lang = L;
  $$('#lang button').forEach(b => { b.classList.toggle('on', b.dataset.l === L); b.setAttribute('aria-pressed', b.dataset.l === L); });
  $$('[data-i]').forEach(el => { el.innerHTML = t(el.dataset.i); });
  $$('[data-ph]').forEach(el => { el.placeholder = t(el.dataset.ph); });
  $$('[data-al]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.al)); });
  if (PAGE !== 'addon') document.title = t('title_' + PAGE);
  if (errCharge) montrerErreur();
  rendre();
}
$('#lang').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  L = b.dataset.l; ecrire('localStorage', 'gd-lang', L);
  applyLang();
});
if (REPORT_URL) $('#ftRep').href = REPORT_URL; else $('#ftRep').remove();

/* ---------- addons.json : la copie de l'onglet s'affiche tout de suite (la carte peut glisser vers sa fiche),
   puis la version en ligne la remplace si elle a changé ---------- */
const CACHE = 'gd-addons';
let errCharge = null;
function charger(txt) {
  const d = JSON.parse(txt);
  if (!d || !Array.isArray(d.addons)) throw new Error('addons.json : « addons » manquant');
  DATA = d;
}
function montrerErreur() {
  if (PAGE === 'install') return;   // la page reste utile sans la liste : le bouton dit « Bientôt »
  let b = $('#err');
  if (!b) { b = document.createElement('div'); b.id = 'err'; b.className = 'err'; b.setAttribute('role', 'alert'); $('#msg').append(b); }
  b.innerHTML = `${t(location.protocol === 'file:' ? 'fileErr' : 'loadErr')}<br><small>${esc(errCharge && errCharge.message)}</small>`;
}
/* Une donnée inattendue ne doit ni vider la page ni bloquer l'onglet : on l'annonce, et la copie est oubliée. */
function rendre() {
  try { renderPage(); return true; } catch (e) { signaler(e); return false; }
}
function signaler(e) { console.error(e); errCharge = e; montrerErreur(); renderUpdater(); }
let vu = lire('sessionStorage', CACHE);
if (vu) { try { charger(vu); renderPage(); } catch (e) { vu = null; DATA = null; } }
applyLang();
renderUpdater();
fetch('addons.json', { cache: 'no-cache' })
  .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
  .then(txt => {
    if (txt === vu) return;
    charger(txt);
    if (errCharge) { errCharge = null; if ($('#err')) $('#err').remove(); }
    ecrire('sessionStorage', CACHE, rendre() ? txt : '');
  })
  .catch(err => { if (DATA) console.error(err); else signaler(err); });   // sinon la copie de l'onglet reste affichée
})();
