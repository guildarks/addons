/* GUILDARKS Addons — script partagé par toutes les pages. Aucun framework, aucune compilation.
 * Tout le contenu des addons vient de addons.json (format : docs/manifest.md du dossier guildarks-dist).
 * Ici : les textes de l'interface (FR/EN), les noms affichés, les dessins et le rendu. */
(() => {
'use strict';
const REPO = 'https://github.com/guildarks/addons';
const REPORT_URL = 'https://tally.so/r/5X2BaM';   // lien du formulaire Tally (https://tally.so/r/…) ; vide = bouton caché
const KOFI_URL = 'https://ko-fi.com/guildarksui';     // dons : simple lien (bas de page, Installation) ; 404.html, sans script, a sa propre copie
const KOFI = `href="${KOFI_URL}" target="_blank" rel="noopener"`;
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
  h1: ['Monte ton interface, <em>pièce par pièce</em>.', 'Build your interface, <em>piece by piece</em>.'],
  hero_p: ['Des addons World of Warcraft qui marchent chacun tout seul, en français et en anglais, sur Retail et WoW Forever. Allume ceux qui te plaisent et regarde le résultat.',
           'World of Warcraft addons that each work on their own, in English and French, on Retail and WoW Forever. Switch on the ones you like and see the result.'],
  see: ['Voir les addons', 'Browse the addons'],
  selA: ['Addons à l\'écran', 'Addons on screen'], preA: ['Choix rapides', 'Quick picks'],
  pAll: ['Tout', 'Everything'], pEss: ['L\'essentiel', 'Essentials'], pCom: ['Combat', 'Combat'], pQue: ['Quêtes', 'Questing'], pNo: ['Rien', 'Nothing'],
  empty: ['Écran vide : allume un addon dans la liste', 'Empty screen: switch on an addon in the list'], open: ['clique pour voir la fiche', 'click to open its page'],
  sel1: ['addon choisi', 'addon selected'], seln: ['addons choisis', 'addons selected'], get: ['Récupérer ma sélection', 'Get my selection'],
  drH: ['Ta sélection', 'Your selection'], drU: ['Le plus simple : GUILDARKS Updater installe tout d\'un coup.', 'Easiest way: GUILDARKS Updater installs everything at once.'], drZ: ['Ou zip par zip :', 'Or one zip at a time:'],
  zone: ['Val d\'Ambre', 'Amber Vale'], cast: ['Trait d\'ombre', 'Shadow bolt'], foe: ['Loup des brumes', 'Mist wolf'], bags: ['Sacs', 'Bags'], gc: ['Guilde', 'Guild'], que: ['Quêtes', 'Quests'],
  q_1: ['Lettres pour le port', 'Letters for the harbour'], q_2: ['Le moulin silencieux', 'The silent mill'], q_3: ['Racines malades', 'Sick roots'],
  c1: ['<b style="color:#F48CBA">Maelle</b> : prêts pour le donjon ?', '<b style="color:#F48CBA">Maelle</b>: ready for the dungeon?'],
  c2: ['<b style="color:#AAD372">Tobin</b> : j\'arrive, je vends mes sacs', '<b style="color:#AAD372">Tobin</b>: coming, selling my junk'],
  c3: ['<b style="color:#3FC7EB">Isaure</b> : portail ouvert', '<b style="color:#3FC7EB">Isaure</b>: portal is up'],
  c4: ['<b style="color:#C69B6D">Orsen</b> : départ dans 5 min', '<b style="color:#C69B6D">Orsen</b>: leaving in 5 min'],
  w1t: ['Prends seulement ce qu\'il te faut', 'Take only what you need'], w1d: ['Chaque addon est autonome. Pas de gros pack obligatoire.', 'Every addon is standalone. No big mandatory pack.'],
  w2t: ['Léger et sans taint', 'Light and taint-free'], w2d: ['Pensés pour le combat : aucune action bloquée, peu de mémoire.', 'Built for combat: no blocked actions, low memory.'],
  w3t: ['Fichiers vérifiables', 'Files you can check'], w3d: ['Chaque zip est publié sur GitHub avec son empreinte SHA-256.', 'Every zip is published on GitHub with its SHA-256 fingerprint.'],
  cmT: ['Commentaires', 'Comments'], cmD: ['Un souci, une idée, une question ? Écris-le ici (il faut un compte GitHub, gratuit). Pour un bug, donne ta version de l’addon et du jeu (Retail ou Forever).', 'A problem, an idea, a question? Write it here (a free GitHub account is needed). For a bug, give your addon version and your game (Retail or Forever).'],
  cmRep: ['Signaler un problème sans compte', 'Report a problem, no account'],
  repD: ['Un bug, une idée, une question ? Le formulaire est privé (seul GUILDARKS le lit) et ne demande pas de compte.', 'A bug, an idea, a question? The form is private (only GUILDARKS reads it) and needs no account.'],
  feat: ['Dernières mises à jour', 'Latest updates'], featd: ['Ce qui vient de changer, addon par addon.', 'What just changed, addon by addon.'],
  upd_c: ['GUILDARKS Updater', 'GUILDARKS Updater'], dlu: ['Télécharger pour Windows', 'Download for Windows'],
  upH: ['Un clic, et tout est à jour', 'One click and everything is up to date'],
  upP: ['GUILDARKS Updater trouve tes jeux, installe les addons que tu choisis et les met à jour. Il garde une copie de chaque version avant de la remplacer.',
        'GUILDARKS Updater finds your games, installs the addons you pick and keeps them updated. It keeps a copy of every version before replacing it.'],
  q1: ['Windows affiche un avertissement ?', 'Does Windows show a warning?'],
  a1: ['C\'est normal : le programme n\'est pas signé, car un certificat est payant. Clique « Informations complémentaires », puis « Exécuter quand même ».',
       'That is expected: the program is not signed, because a certificate costs money. Click "More info", then "Run anyway".'],
  q2: ['Vérifier le fichier', 'Check the file'], v3c: ['Empreinte SHA-256 de l\'installeur :', 'Installer SHA-256 fingerprint:'],
  q3: ['Le désinstaller', 'Uninstall it'],
  a3: ['Paramètres Windows, puis Applications. Tes addons, tes jeux et tes réglages de jeu ne sont pas touchés.', 'Windows Settings, then Apps. Your addons, games and game settings are not touched.'],
  inU: ['Installation…', 'Installing…'], okU: ['À jour', 'Up to date'], wtU: ['En attente', 'Waiting'], allU: ['Tout est à jour', 'Everything is up to date'], woU: ['Mise à jour en cours…', 'Updating…'],
  all: ['Tous les addons', 'All addons'], alld: ['Clique sur un addon pour ouvrir sa fiche.', 'Click an addon to open its page.'],
  ph: ['Nom ou fonction : sacs, quête, minicarte…', 'Name or feature: bags, quest, minimap…'], none: ['Aucun addon ne correspond. Essaie un autre mot.', 'No addon matches. Try another word.'],
  inst: ['Installer un addon', 'Install an addon'],
  instd: ['Deux façons : avec GUILDARKS Updater (Windows), qui installe et met à jour tes addons pour toi, ou à la main en quatre étapes.',
          'Two ways: with GUILDARKS Updater (Windows), which installs and updates your addons for you, or by hand in four steps.'],
  updMore: ['En savoir plus', 'Learn more'],
  m1: ['Avec GUILDARKS Updater', 'With GUILDARKS Updater'],
  up_p: ['Un petit programme Windows qui trouve tes jeux (Retail et WoW Forever), installe les addons GUILDARKS que tu choisis et les tient à jour. Il sauvegarde chaque version avant de la remplacer et se met à jour tout seul.',
         'A small Windows program that finds your games (Retail and WoW Forever), installs the GUILDARKS addons you pick and keeps them up to date. It backs up every version before replacing it and updates itself.'],
  s1: ['Télécharge l\'installeur avec le bouton ci-dessus, puis lance-le. Il s\'installe pour ton compte Windows, sans droits administrateur, avec un raccourci sur le bureau et dans le menu Démarrer.',
       'Download the installer with the button above, then run it. It installs for your Windows account, without admin rights, with a shortcut on the desktop and in the Start menu.'],
  s2: ['Si Windows affiche « Windows a protégé votre ordinateur » (SmartScreen) : clique « Informations complémentaires », puis « Exécuter quand même ».',
       'If Windows shows "Windows protected your PC" (SmartScreen): click "More info", then "Run anyway".'],
  s2b: ['C\'est normal : GUILDARKS Updater n\'est pas signé (un certificat de signature est payant). Tu peux vérifier le fichier avec son empreinte SHA-256, plus bas.',
        'This is expected: GUILDARKS Updater is not signed (a code-signing certificate costs money). You can check the file with its SHA-256 fingerprint, below.'],
  s3: ['Ouvre GUILDARKS Updater : il trouve tes jeux. Choisis tes addons et clique « Installer ». Ensuite, « Tout mettre à jour » suffit.',
       'Open GUILDARKS Updater: it finds your games. Pick your addons and click "Install". After that, "Update all" is all you need.'],
  s4: ['Pour le désinstaller : Paramètres Windows → Applications. Il ne touche jamais à tes addons installés, ni à tes jeux, ni à tes réglages de jeu (WTF). La case « Supprimer aussi mes réglages et sauvegardes » (décochée par défaut) efface seulement ses propres réglages.',
       'To uninstall it: Windows Settings → Apps. It never touches your installed addons, your games or your game settings (WTF). The "Also delete my settings and backups" box (unchecked by default) only deletes its own settings.'],
  m2: ['À la main', 'By hand'],
  t1: ['Télécharge le zip sur la fiche de l\'addon : <a class="lien" href="addons.html">voir les addons</a>.', 'Download the zip from the addon\'s page: <a class="lien" href="addons.html">browse the addons</a>.'],
  t2: ['Ouvre le dossier des addons de ton jeu :', 'Open your game\'s addons folder:'],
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
  v0: ['Sous Windows, ouvre PowerShell dans le dossier de l\'installeur et tape :', 'On Windows, open PowerShell in the installer\'s folder and type:'],
  v3: ['Le résultat doit être identique à l\'empreinte SHA-256 de l\'installeur :', 'The result must match the installer\'s SHA-256 fingerprint:'],
  v2u: ['Sinon, ne lance pas le fichier et retélécharge-le.', 'If not, do not run the file: download it again.'],
  copy: ['Copier', 'Copy'], copied: ['Copié', 'Copied'], copyFail: ['Copie impossible : sélectionne le texte à la main.', 'Could not copy: select the text by hand.'],
  rights: ['Tous droits réservés.', 'All rights reserved.'],
  foot: ['World of Warcraft est une marque de Blizzard Entertainment. Site non affilié à Blizzard.', 'World of Warcraft is a trademark of Blizzard Entertainment. This site is not affiliated with Blizzard.'],
  dl: ['Télécharger', 'Download'], soon: ['Bientôt', 'Soon'], dlstart: ['Téléchargement de', 'Downloading'], cat_all: ['Tout', 'All'], catg: ['Catégorie', 'Category'],
  tab_desc: ['Description', 'Description'], tab_rel: ['Versions', 'Releases'], tab_inst: ['Installation', 'Install'], tab_help: ['Aide et commentaires', 'Help and comments'],
  shot: ['Capture', 'Screenshot'], zoom: ['Agrandir', 'Enlarge'], lbPrev: ['Capture précédente', 'Previous screenshot'], lbNext: ['Capture suivante', 'Next screenshot'],
  ver: ['Version', 'Version'], upd: ['Mise à jour', 'Updated'], gam: ['Jeux', 'Games'], langs: ['Langues', 'Languages'], dossier: ['Dossier', 'Folder'],
  lic: ['Licence', 'License'], licV: ['Tous droits réservés', 'All rights reserved'], latest: ['Dernière', 'Latest'], cmds: ['Commandes', 'Commands'],
  wip: ['En préparation. Reviens bientôt !', 'In progress. Come back soon!'], wipShort: ['En préparation', 'In progress'],
  t1f: ['Télécharge le zip de cet addon.', 'Download this addon\'s zip.'], fullGuide: ['Guide complet', 'Full guide'],
  hashHint: ['Empreinte SHA-256, pour vérifier le zip', 'SHA-256 fingerprint, to check the zip'], copyHash: ['Copier l\'empreinte SHA-256', 'Copy the SHA-256 fingerprint'],
  relPage: ['Page de la version sur GitHub', 'Release page on GitHub'], autres: ['Autres addons', 'Other addons'],
  notFound: ['Addon introuvable.', 'Addon not found.'],
  loadErr: ['Impossible de lire la liste des addons.', 'Could not read the addon list.'],
  fileErr: ['Ouvert en fichier local, le navigateur bloque la lecture de addons.json. Lance un petit serveur (voir docs/deploy.md).',
            'Opened as a local file, the browser blocks reading addons.json. Start a small local server (see docs/deploy.md).'],
  find: ['Rechercher', 'Search'], close: ['Fermer', 'Close'], rep: ['Signaler un problème', 'Report a problem'],
  cafe: ['M\'offrir un café', 'Buy me a coffee'],
  don: [`Tout est gratuit et le restera. Si un addon te plaît, tu peux <a class="lien" ${KOFI}>m'offrir un café</a>.`,
        `Everything is free and will stay free. If you like an addon, you can <a class="lien" ${KOFI}>buy me a coffee</a>.`],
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
  TTG_RappelAuras: ['Rappel d\'auras', 'Aura Reminders'],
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
  TTG_RappelAuras: '<path d="M12 3a6 6 0 016 6v4.2l1.7 2.6a.9.9 0 01-.8 1.4H5.100a.9.9 0 01-.8-1.4L6 13.200V9a6 6 0 016-6z"/><path class="a" d="M9.300 18.500h5.400a2.700 2.700 0 01-5.400 0z"/>',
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
  tasse: '<path d="M5 9h11v6.5a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 10.5h1.5a2.5 2.5 0 010 5H16M8.5 3v2.5M12.5 3v2.5"/>',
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
  else inner = `<b aria-hidden="true">${esc(String(a.nom || a.id || '?').replace(/^TTG_/, '').charAt(0).toUpperCase())}</b>`;
  return `<span class="io ${cls}" style="--c:${color(a)}">${inner}</span>`;
}
const tuileOr = k => `<span class="io f">${des(k)}</span>`;
/* Réécrit un bloc seulement s'il change : la version en ligne qui remplace la copie ne fait perdre ni le focus, ni la lecture. */
function poser(el, h) { if (el._h !== h) { el.innerHTML = h; el._h = h; } }

/* ---------- formats ---------- */
function fmtDate(iso, long) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return esc(iso || '—');
  const d = new Date(+m[1], +m[2] - 1, +m[3]);   // date locale : pas de décalage de fuseau
  return d.toLocaleDateString(L === 'fr' ? 'fr-FR' : 'en-GB', long ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long' });
}
function fmtSize(n) {
  if (typeof n !== 'number' || !isFinite(n) || n < 0) return '—';
  const u = L === 'fr' ? ['o', 'Ko', 'Mo'] : ['B', 'KB', 'MB'];
  if (n < 1024) return n + ' ' + u[0];
  if (n < 1048576) return Math.round(n / 1024) + ' ' + u[1];
  const v = (n / 1048576).toFixed(1);
  return (L === 'fr' ? v.replace('.', ',') : v) + ' ' + u[2];
}
const GAMES = { retail: 'Retail', forever: 'WoW Forever' };
const gameText = jeux => (Array.isArray(jeux) ? jeux : []).map(j => esc(a1(GAMES, j) || j)).join(', ');

/* ---------- données ---------- */
let DATA = null;
const addons = () => (DATA && Array.isArray(DATA.addons) ? DATA.addons.filter(a => a && a.id) : []);
const catLabel = k => esc(P(((DATA && DATA['catégories']) || {})[k]) || k || '');
/* Publié = une version en ligne. « status »: "soon" (ou pas de latest) = à venir : ni version, ni lien. */
const published = a => a.status !== 'soon' && !!(a.latest && a.latest.version);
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

/* ---------- GUILDARKS Updater (bloc « updater » de addons.json, rempli par l'Action) ---------- */
/* Seulement une version x.y.z et l'adresse exacte de sa Release : sinon le bouton reste « Bientôt ». */
function updater() {
  const u = DATA && DATA.updater;
  if (!u || typeof u !== 'object') return null;
  const v = String(u.version || '');
  if (!/^\d+\.\d+\.\d+$/.test(v)) return null;
  return u.url === `${REPO}/releases/download/Updater-${v}/GUILDARKS-Updater-${v}-setup.exe` ? u : null;
}
function updBouton(cle, cls = '') {
  const u = updater(), pt = cle === 'upd_c' ? '' : u ? `${u.version} · ${fmtSize(u.taille)}` : '';
  if (u) return `<a class="bt g ${cls}" href="${esc(u.url)}" download data-name="GUILDARKS Updater ${esc(u.version)}">${I('down')}${t(cle)}${pt ? `<small>${pt}</small>` : ''}</a>`;
  return `<span class="bt g off ${cls}" role="link" aria-disabled="true">${I('down')}${t(cle)}${DATA || errCharge ? `<small>${t('soon')}</small>` : ''}</span>`;
}
/* Les emplacements : data-upd="clé du texte", et data-updsha pour l'empreinte de l'installeur. */
function renderUpdater() {
  const u = updater();
  $$('[data-upd]').forEach(e => { const h = updBouton(e.dataset.upd); if (e.dataset.h !== h) { e.innerHTML = h; e.dataset.h = h; } });
  $$('[data-updsha]').forEach(e => { e.textContent = u && /^[0-9a-f]{64}$/i.test(String(u.sha256 || '')) ? u.sha256 : '—'; });
  const c = $('[data-copy=shaU]');   // rien à copier tant que l'empreinte est inconnue
  if (c) c.hidden = $('#shaU').textContent === '—';
}
/* Bouton d'un zip ; une adresse refusée par safeUrl donne un bouton éteint. */
function zipLien(a, r, cls, dedans, label) {
  const u = safeUrl(r.url), al = label ? ` aria-label="${esc(label)}"` : '';
  return u === '#' ? `<span class="${cls} off" role="link" aria-disabled="true"${al}>${dedans}</span>`
    : `<a class="${cls}" href="${esc(u)}" download data-name="${esc(a.id + '-' + r.version + '.zip')}"${al}>${dedans}</a>`;
}
const nouveautes = r => { const n = P(r['nouveautés']); return Array.isArray(n) ? n : n ? [n] : []; };

/* ---------- accueil : l'écran de jeu, monté pièce par pièce ---------- */
/* Une pièce par id. Un addon sans pièce garde son interrupteur et compte dans la sélection. */
function pieces() {
  const fr = L === 'fr';
  const sorts = [['sword', '#c0503c'], ['fire', '#d9772c'], ['ice', '#4aa3d8'], ['bolt', '#d9b13c'], ['moon', '#8a63d2'], ['drop', '#b83a4e'], ['shield', '#6f86a8'], ['leaf', '#4f9e5c'], ['star', '#d6a24a'], ['eye', '#6a5bd0'], ['arrow', '#7f8f4a'], ['heart', '#3f9f8c']];
  const objets = [['flask', '#b83a4e'], ['flask', '#4a86d8'], ['book', '#8a63d2'], ['gem', '#4a86d8'], ['ore', '#8f97a8'], ['leaf', '#4f9e5c'], ['sword', '#d9772c'], ['ore', '#8f97a8'], ['shield', '#4a86d8'], ['leaf', '#4f9e5c'], ['gem', '#8a63d2'], ['book', '#8f97a8'], ['arrow', '#8f97a8'], ['star', '#d9772c']];
  const quete = (m, a, b) => `<span class="qr"><b>${m}</b><span>${a}<span class="mu">${b}</span></span></span>`;
  const plaque = (c, st, n, l, w) => `<span class="np ${c}" style="${st}"><span class="pn"><span>${n}</span><span class="or">${l}</span></span><span class="b"><i style="width:${w}%"></i></span></span>`;
  const trait = p => `<svg class="i" viewBox="0 0 24 24">${p}</svg>`;
  // [décalage de départ x, y ; dessin ; classe]
  return {
    TTG_InfoBar: [0, 4, `<span>${trait('<path d="M4 7h16M4 12h16M4 17h16"/>') + trait('<circle cx="12" cy="8" r="4"/><path d="M4.5 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500"/>') + trait('<path d="M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2z"/>') + trait('<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/>')}<em>${fr ? 'Herboristerie' : 'Herbalism'} 66/75</em></span><b id="clk"></b><span><em>118 <span class="mu">${fr ? 'ips' : 'fps'}</span></em><em>20 <span class="mu">ms</span></em><em>143<i class="coin"></i></em></span>`, 'gl'],
    TTG_ActionBars: [0, 5, sorts.map((a, i) => `<span class="h${i % 4 === 2 ? ' q' : ''}" style="--a:${a[1]};--n:${i}">${des(a[0])}</span>`).join(''), ''],
    TTG_ExpBar: [0, 5, '<b>27</b><span class="b"><u></u><i></i></span><b>28</b>', ''],
    TTG_Minimap: [4, -3, `<span class="o"></span><span class="m"></span><i class="dt" style="--q:#E3C285;left:27%;top:26%"></i><i class="dt" style="--q:#7fd0a0;left:70%;top:36%"></i><i class="dt" style="--q:#7fc4e8;left:58%;top:62%"></i><svg class="d aw" viewBox="0 0 24 24"><path d="M12 2l7 19-7-4-7 4z"/></svg><span class="n gl"><span class="ti">${t('zone')}</span> <span class="mu">47.1, 58.2</span></span>`, ''],
    TTG_Carte: [-4, -3, `<span class="m"></span><svg class="rt" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M24 76C36 62 44 70 54 54S70 44 80 28"/></svg><span class="fl"><i style="--q:#E3C285"></i><i style="--q:#7fc4e8"></i><i style="--q:#7fd0a0"></i><i style="--q:#c79be8"></i></span><span class="z ti">${t('zone')}</span><span class="p"><span class="ti">${t('que')}</span>${quete('?', t('q_1'), fr ? '600 m' : '0.4 mi') + quete('!', t('q_2'), fr ? '1,4 km' : '0.9 mi') + quete('!', t('q_3'), fr ? '2,6 km' : '1.6 mi')}</span>`, 'gl'],
    TTG_SuiviQuetes: [5, 0, `<span class="ti">${t('que')}</span>${[['q_1', '100%', '#7fd0a0', '1/1'], ['q_2', '45%', '#E3C285', '3/8'], ['q_3', '70%', '#E3C285', '4/6']].map(x => `<span class="r"><s style="--p:${x[1]};--k:${x[2]}"></s><span>${t(x[0])}</span><span style="color:${x[2]}">${x[3]}</span></span>`).join('')}`, 'gl'],
    TTG_Bags: [5, 3, `<span class="hd"><span class="ti">${t('bags')}</span><span class="mu">14/24</span></span><span class="c">${Array.from({ length: 24 }, (_, i) => (objets[i] ? `<i class="f" style="--q:${objets[i][1]}">${des(objets[i][0])}</i>` : '<i></i>')).join('')}</span><span class="ft2"><span class="mu">${fr ? 'Trier' : 'Sort'}</span><span>143<i class="coin"></i></span></span>`, 'gl'],
    TTG_Chat: [-5, 2, `<span class="tb2"><b>${t('gc')}</b><span>${fr ? 'Groupe' : 'Group'}</span><span>${fr ? 'Privé' : 'Whispers'}</span></span>${[['20:41', 'c1'], ['20:41', 'c2'], ['20:42', 'c3'], ['20:43', 'c4']].map((c, i) => `<span class="li" style="animation-delay:${1.2 + i * .5}s"><span class="mu">${c[0]}</span> ${t(c[1])}</span>`).join('')}<span class="in2 mu">${fr ? 'Écrire à la guilde…' : 'Write to the guild…'}</span>`, 'gl'],
    TTG_Plaques: [0, -4, plaque('o', 'left:0;top:0;width:52%', fr ? 'Sanglier épineux' : 'Thorn boar', 26, 100) + plaque('o', 'right:-13%;top:1.4cqw;width:52%', t('foe'), 27, 74) + plaque('t', 'left:14%;right:14%;bottom:.4cqw', t('foe'), 27, 60), ''],
    TTG_CastBar: [0, 4, `<span class="f"><i></i></span><span class="x">${des('moon')}<span class="mil">${t('cast')}</span><span>2.4 s</span></span>`, 'gl'],
    TTG_Compagnon: [-2, 4, '<span class="sh"></span><span class="e"><i></i><i></i><u></u><u></u></span><s></s><s></s>', ''],
  };
}

/* Choix rapides : des ids ; ceux qui ne sont pas publiés sont ignorés. */
const CHOIX = {
  pAll: null,
  pEss: ['TTG_Bags', 'TTG_ActionBars', 'TTG_InfoBar', 'TTG_Minimap', 'TTG_Chat'],
  pCom: ['TTG_ActionBars', 'TTG_Plaques', 'TTG_CastBar', 'TTG_InfoBar'],
  pQue: ['TTG_Carte', 'TTG_SuiviQuetes', 'TTG_Minimap', 'TTG_Compagnon', 'TTG_ExpBar'],
  pNo: [],
};
const publies = () => addons().filter(published);
const idsDe = k => publies().map(a => a.id).filter(id => !CHOIX[k] || CHOIX[k].includes(id));

/* Sélection : null = tout (un nouvel addon est donc allumé). Gardée le temps de l'onglet, pour le retour d'une fiche. */
let sel = (() => { try { const l = JSON.parse(lire('sessionStorage', 'gd-sel')); return Array.isArray(l) ? new Set(l) : null; } catch (e) { return null; } })();
const choisi = id => !sel || sel.has(id);
const choisis = () => publies().filter(a => choisi(a.id));
function choisir(ids) {
  const tous = publies().map(a => a.id);
  sel = tous.every(id => ids.includes(id)) ? null : new Set(ids);
  ecrire('sessionStorage', 'gd-sel', JSON.stringify(sel && [...sel]));
  sync();
}
const nbChoisis = n => `${n} ${t((L === 'fr' ? n < 2 : n === 1) ? 'sel1' : 'seln')}`;
const poids = l => fmtSize(l.reduce((s, a) => s + (Number(a.latest.taille) || 0), 0));

const teinte = c => document.documentElement.style.setProperty('--tint', c);
function sync() {
  $$('#pcs .pc').forEach(e => e.classList.toggle('on', choisi(e.dataset.id)));
  $$('#chs .ch').forEach(e => { const o = choisi(e.dataset.id); e.classList.toggle('on', o); e.setAttribute('aria-checked', o); });
  const l = choisis(), ids = new Set(l.map(a => a.id));
  $$('#pre button').forEach(b => { const p = idsDe(b.dataset.p), o = p.length === ids.size && p.every(x => ids.has(x)); b.classList.toggle('on', o); b.setAttribute('aria-pressed', o); });
  $('#voidt').classList.toggle('on', !$('#pcs .pc.on'));
  $('#getN').textContent = nbChoisis(l.length);
  $('#getS').textContent = l.length ? poids(l) : '';
  $('#getB').disabled = !l.length;
}
/* Met une pièce en avant (survol ou clavier) ; « lien » : on est sur la pièce, un clic ouvre la fiche. */
function vedette(id, lien) {
  const p = id && $$('#pcs .pc.on').find(e => e.dataset.id === id), a = id && addons().find(x => x.id === id), lab = $('#lab');
  $('#scr').classList.toggle('hov', !!p);
  $$('#pcs .pc').forEach(e => e.classList.toggle('hot', e === p));
  teinte(a && choisi(id) ? color(a) : '#DEB870');
  lab.classList.toggle('on', !!p);
  if (!p) return;
  lab.style.setProperty('--c', color(a));
  lab.innerHTML = esc(nom(a)) + (lien ? `<small>${t('open')}</small>` : '');
  const b = $('#bay').getBoundingClientRect(), r = p.getBoundingClientRect(), w = lab.offsetWidth / 2;
  lab.style.left = Math.max(w + 4, Math.min(b.width - w - 4, r.left - b.left + r.width / 2)) + 'px';
  lab.style.top = (r.top - b.top > 54 ? r.top - b.top - 50 : r.bottom - b.top + 12) + 'px';
}
function tiroir() {
  const l = choisis(); if (!l.length) return;
  ouvrir('sel', `<div class="dr">${croix()}<h2>${t('drH')}</h2><span class="gris">${nbChoisis(l.length)} · ${poids(l)}</span>
  <div class="box"><p>${t('drU')}</p>${updBouton('dlu')}</div><p>${t('drZ')}</p>
  ${l.map(a => `<div class="ln">${tuile(a)}<span><b>${esc(nom(a))}</b><small>${esc(a.latest.version)} · ${fmtSize(a.latest.taille)}</small></span>${zipLien(a, a.latest, 'bt s', I('down'), `${t('dl')} ${nom(a)}`)}</div>`).join('')}</div>`, { label: t('drH') });
}

let accueilPret = false;
function renderHome() {
  const l = publies(), P0 = pieces(), ordre = Object.keys(P0), arrive = !accueilPret && !RM.matches && !lire('sessionStorage', 'gd-vu');
  $('#pcs').innerHTML = ordre.map((id, i) => {
    const a = l.find(x => x.id === id), p = P0[id];
    return a ? `<a class="pc ${p[3]}" id="x-${id}" href="${ficheUrl(a)}" data-id="${id}" aria-label="${esc(nom(a))}" style="--c:${color(a)};--dx:${p[0]}cqw;--dy:${p[1]}cqw;--o:${i}">${p[2]}</a>` : '';
  }).join('');
  $('#chs').innerHTML = l.map(a => `<button class="ch" type="button" role="switch" data-id="${esc(a.id)}">${tuile(a, '')}<span>${esc(nomCourt(a))}</span><i class="sg"></i></button>`).join('');
  $('#pre').innerHTML = Object.keys(CHOIX).map(k => `<button type="button" data-p="${k}">${t(k)}</button>`).join('');
  $('#pcs').getBoundingClientRect();   // position de départ prise en compte avant d'allumer les pièces
  if (arrive) { $('#scr').classList.add('arrive'); setTimeout(() => $('#scr').classList.remove('arrive'), 2600); }
  sync();
  ecrire('sessionStorage', 'gd-vu', '1');
  const der = l.slice().sort(byDate);
  $('#nw').innerHTML = der.slice(0, 5).map(a => `<a href="${ficheUrl(a)}" data-id="${esc(a.id)}" style="--c:${color(a)}">${tuile(a)}<span><b>${esc(nom(a))}</b><small>${esc(a.latest.version)}</small></span><p>${esc(nouveautes(a.latest)[0] || '')}</p><time datetime="${esc(a.latest.date)}">${fmtDate(a.latest.date)}</time>${I('droite')}</a>`).join('');
  $('#secNew').hidden = !der.length;
  heure();
  fenetreUpdater(der.slice(0, 4));
  if (!accueilPret) { accueilPret = true; brancherAccueil(); }
}
function heure() { const e = $('#clk'), d = new Date(); if (e) e.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }

function brancherAccueil() {
  const bay = $('#bay'), scr = $('#scr'), chs = $('#chs');
  let tactile = false;   // lu à l'appui : le « click » ne dit pas partout s'il vient d'un doigt
  chs.addEventListener('pointerdown', e => { tactile = e.pointerType === 'touch'; });
  chs.addEventListener('click', e => {
    const b = e.target.closest('.ch'); if (!b) return;
    const id = b.dataset.id, ids = choisis().map(a => a.id);
    choisir(ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]);
    vedette(id);
    if (tactile) { clearTimeout(vedette.t); vedette.t = setTimeout(() => vedette(''), 1300); }
  });
  $('#pre').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { vedette(''); choisir(idsDe(b.dataset.p)); } });
  $('#getB').addEventListener('click', tiroir);
  [[$('#pcs'), true], [chs, false]].forEach(([z, lien]) => {
    const id = e => { const x = e.target.closest('[data-id]'); return x ? x.dataset.id : ''; };
    z.addEventListener('pointerover', e => { if (e.pointerType !== 'touch') vedette(id(e), lien); });
    z.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') vedette(''); });
    z.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) vedette(id(e), lien); });
    z.addEventListener('focusout', () => vedette(''));
  });
  bay.addEventListener('pointermove', e => {
    if (RM.matches || e.pointerType === 'touch') return;
    const r = bay.getBoundingClientRect();
    scr.style.setProperty('--bx', -((e.clientX - r.left) / r.width - .5) * 22 + 'px');
    scr.style.setProperty('--by', -((e.clientY - r.top) / r.height - .5) * 14 + 'px');
  });
  bay.addEventListener('pointerleave', () => { scr.style.setProperty('--bx', '0px'); scr.style.setProperty('--by', '0px'); });
  // Rien ne bouge (et rien ne se calcule) quand l'écran n'est plus visible.
  new IntersectionObserver(l => scr.classList.toggle('dort', !l[l.length - 1].isIntersecting)).observe(scr);
  new IntersectionObserver(l => { fenU.vue = l[l.length - 1].isIntersecting; if (fenU.vue && fenU.suite) { const f = fenU.suite; fenU.suite = null; f(); } }, { threshold: .3 }).observe($('#uw'));
  setInterval(heure, 5000);
}

/* Fenêtre de l'Updater : une animation décorative (aria-hidden), arrêtée hors de l'écran. */
const fenU = { vue: false, suite: null, n: 0 };
function fenetreUpdater(l) {
  const n = ++fenU.n, z = $('#uwL'), etat = k => { $('#uwS').textContent = t(k); };
  fenU.suite = null;
  z.innerHTML = l.map(a => `<div class="ur" style="--c:${color(a)}">${tuile(a)}<div><b>${esc(nom(a))}</b><div class="pb"><i></i></div></div><em>${t('wtU')}</em></div>`).join('');
  const rs = $$('.ur', z), fini = r => { r.classList.add('ok'); $('em', r).textContent = t('okU'); };
  if (RM.matches || !rs.length) { rs.forEach(r => { fini(r); $('.pb i', r).style.width = '100%'; }); etat('allU'); return; }
  const quand = f => { if (n !== fenU.n) return; if (fenU.vue) f(); else fenU.suite = f; };
  const debut = () => {
    rs.forEach(r => { r.classList.remove('ok'); $('em', r).textContent = t('wtU'); $('.pb i', r).getAnimations().forEach(x => x.cancel()); });
    etat('woU'); ligne(0);
  };
  const ligne = i => {
    if (i >= rs.length) { etat('allU'); setTimeout(() => quand(debut), 4200); return; }
    $('em', rs[i]).textContent = t('inU');
    $('.pb i', rs[i]).animate([{ width: '0%' }, { width: '62%', offset: .6 }, { width: '100%' }], { duration: 850 + i * 160, easing: 'ease-in-out', fill: 'forwards' })
      .onfinish = () => { if (n !== fenU.n) return; fini(rs[i]); quand(() => ligne(i + 1)); };
  };
  etat('woU'); quand(debut);
}

/* ---------- images des captures : entière sur un fond flou d'elle-même, ou remplissant le cadre si sa forme s'y prête ---------- */
const forme = (s, min, max, large) => { const r = s.largeur / s.hauteur; return r > min && r < max && s.largeur > large ? ' cv' : ''; };
const image = (s, src, alt, attr) => `<img class="bl" alt="" aria-hidden="true" decoding="async"${attr} src="${esc(miniOf(s))}"><img alt="${esc(alt)}" decoding="async"${attr}${dimAttr(s)} src="${esc(src)}">`;

/* ---------- liste ---------- */
/* Jeux et langues d'un addon, en petites étiquettes : Retail, WoW Forever, FR, EN. */
function etiquettes(a) {
  const tab = x => (Array.isArray(x) ? x.filter(Boolean) : []), jeux = tab((a.latest || {}).jeux).map(j => a1(GAMES, j) || j), langues = tab(a.langues).map(x => String(x).toUpperCase());
  const l = [...jeux, ...langues];
  return l.length ? `<div class="et">${l.map(x => `<span>${esc(x)}</span>`).join(' ')}</div>` : '';
}
function card(a) {
  const s = carteShot(a), pub = published(a);
  return `<a class="cd" href="${ficheUrl(a)}" data-id="${esc(a.id)}" style="--c:${color(a)}">
  ${s ? `<div class="im${forme(s, 0, 2.4, 500)}">${image(s, miniOf(s), '', ' loading="lazy"')}</div>` : `<div class="im vide" aria-hidden="true">${tuile(a)}</div>`}
  <div class="cb"><div class="h">${tuile(a)}<h2>${esc(nom(a))}</h2></div><p>${esc(P(a['résumé']))}</p>
  ${etiquettes(a)}<div class="m"><span>${catLabel(a['catégorie'])}</span><span>${pub ? `${esc(a.latest.version)} · ${fmtDate(a.latest.date)}` : `<b class="bientot">${t('soon')}</b>`}</span></div></div></a>`;
}
let catVoulue = params.get('cat') || 'all', cat = 'all';   // voulue : peut n'exister que dans la version en ligne de la liste
function renderList() {
  const all = addons().slice().sort((x, y) => (published(y) - published(x)) || byDate(x, y));
  const used = new Set(all.map(a => a['catégorie']));
  const keys = Object.keys((DATA && DATA['catégories']) || {}).filter(k => used.has(k));
  cat = keys.includes(catVoulue) ? catVoulue : 'all';
  poser($('#cats'), ['all', ...keys].map(k => `<button type="button" data-c="${esc(k)}">${k === 'all' ? t('cat_all') : catLabel(k)}</button>`).join(''));
  poser($('#allGrid'), all.map(card).join(''));
  filter(false);
}
function filter(geste = true) {
  const q = $('#q').value.trim(), mots = motsDe(q), cs = $$('#allGrid .cd');
  const anime = geste && !RM.matches;
  const avant = new Map(anime ? cs.filter(c => !c.hidden).map(c => [c, c.getBoundingClientRect()]) : []);
  let n = 0;
  cs.forEach(c => {
    const a = addons().find(x => x.id === c.dataset.id);
    const ok = !!a && (cat === 'all' || a['catégorie'] === cat) && trouve(a, mots);
    c.hidden = !ok; if (ok) n++;
  });
  $('#empty').hidden = n > 0;
  $$('#cats button').forEach(b => { const o = b.dataset.c === cat; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o); });
  if (!geste) return;
  const u = new URL(location.href);
  q ? u.searchParams.set('q', q) : u.searchParams.delete('q');
  cat !== 'all' ? u.searchParams.set('cat', cat) : u.searchParams.delete('cat');
  try { history.replaceState(history.state, '', u.pathname + u.search); } catch (e) {}
  if (!anime) return;
  cs.filter(c => !c.hidden).forEach(c => {   // les cartes gardées glissent à leur nouvelle place, les autres apparaissent
    const p = avant.get(c), r = c.getBoundingClientRect();
    if (!p) c.animate([{ opacity: 0, transform: 'scale(.93)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
    else if (p.left !== r.left || p.top !== r.top) c.animate([{ transform: `translate(${p.left - r.left}px,${p.top - r.top}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
}
if (PAGE === 'addons') {
  $('#q').value = params.get('q') || '';
  $('#q').addEventListener('input', () => filter());
  $('#cats').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cat = catVoulue = b.dataset.c; filter(); } });
  $('#allGrid').addEventListener('pointermove', e => {   // halo de la couleur de l'addon sous la souris
    const c = e.target.closest('.cd'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
  });
}

/* ---------- onglets (fiche, installation) : clic, flèches, Début et Fin ---------- */
function brancherOnglets(z, choisirOnglet) {
  z.addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) choisirOnglet(b.dataset.t); });
  z.addEventListener('keydown', e => {
    const l = $$('[role=tab]', z), i = l.indexOf(document.activeElement);
    const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: l.length - 1 }[e.key];
    if (i < 0 || j === undefined || e.altKey || e.ctrlKey || e.metaKey) return;   // Alt+gauche = page précédente
    e.preventDefault(); const b = l[(j + l.length) % l.length]; choisirOnglet(b.dataset.t); b.focus();
  });
}
function marquerOnglet(z, k) {
  $$('[role=tab]', z).forEach(b => {
    const o = b.dataset.t === k, p = document.getElementById(b.getAttribute('aria-controls'));
    b.classList.toggle('on', o); b.setAttribute('aria-selected', o); b.tabIndex = o ? 0 : -1;
    if (p) p.hidden = !o;
  });
}

/* ---------- installation à la main (fiche et page Installation) ---------- */
let jeu = 0;
const JEUX = [['Retail', '_retail_'], ['WoW Forever', '_forever_']];
const chemin = () => `World of Warcraft\\${JEUX[jeu][1]}\\Interface\\AddOns`;
const copier = id => `<button class="bt s" type="button" data-copy="${id}">${I('copier')}${t('copy')}</button>`;
const aLaMain = premier => `<div class="st"><div>${t(premier)}</div>
  <div>${t('t2')}<div class="cp"><div class="sw sm" role="group" aria-label="${esc(t('gam'))}">${JEUX.map((g, i) => `<button type="button" data-jeu="${i}" class="${i === jeu ? 'on' : ''}" aria-pressed="${i === jeu}">${g[0]}</button>`).join('')}</div></div><div class="cp"><code id="pth">${chemin()}</code>${copier('pth')}</div></div>
  <div>${t('t3')}<br><small>${t('t3b')}</small></div><div>${t('t4')}</div></div>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-jeu]'); if (!b) return;
  jeu = +b.dataset.jeu; $('#pth').textContent = chemin();
  $$('[data-jeu]').forEach(x => { const o = +x.dataset.jeu === jeu; x.classList.toggle('on', o); x.setAttribute('aria-pressed', o); });
});

/* ---------- page Installation : #updater ou #manuel dans l'adresse ouvre le bon onglet ---------- */
const voie = () => (location.hash === '#manuel' ? 'manuel' : 'updater');
/* Marche aussi sans addons.json : les commandes gardent alors « x.y.z ». */
function renderInstall() {
  poser($('#etapes'), aLaMain('t1'));
  const u = updater(), l = addons().filter(published), a = l.find(x => x.id === 'TTG_Bags') || l[0];
  const commande = f => `Get-FileHash .\\${f} -Algorithm SHA256`;
  $('#cmdU').textContent = commande(`GUILDARKS-Updater-${u ? u.version : 'x.y.z'}-setup.exe`);
  $('#cmdZ').textContent = commande(a ? `${a.id}-${a.latest.version}.zip` : 'TTG_Bags-x.y.z.zip');
}
if (PAGE === 'install') {
  const how = $('#how');
  marquerOnglet(how, voie());
  brancherOnglets(how, k => {
    marquerOnglet(how, k);
    try { history.replaceState(history.state, '', '#' + k); } catch (e) {}   // l'adresse se partage
  });
  addEventListener('hashchange', () => { marquerOnglet(how, voie()); $('#' + voie()).scrollIntoView(); });
}

/* ---------- fiche ---------- */
/* Retour de connexion GitHub (?giscus=…) ou lien direct vers les commentaires : on ouvre leur onglet. */
let tab = params.has('giscus') || location.hash === '#comments' ? 'help' : 'desc';
let allerAide = tab === 'help';
let ficheA = null, vues = [], vueN = 0;
const LANGUES = { fr: ['français', 'French'], en: ['anglais', 'English'] };
const langText = a => { const s = (Array.isArray(a.langues) ? a.langues : []).map(x => (a1(LANGUES, x) ? LANGUES[x][L === 'fr' ? 0 : 1] : String(x).toUpperCase())).join(', '); return esc(s.charAt(0).toUpperCase() + s.slice(1)); };

function renderAddon() {
  const tous = addons(), n = tous.findIndex(x => x.id === params.get('id')), a = tous[n];
  $('#fiche').hidden = !a; $('#absent').hidden = !!a;
  if (!a) { document.title = t('notFound') + ' — GUILDARKS'; return; }
  document.title = nom(a) + ' — GUILDARKS Addons';
  $('meta[name=description]').content = P(a['résumé']) || '';
  ficheA = a; teinte(color(a));
  const lt = a.latest || {}, pub = published(a);
  const liste = o => (Array.isArray(o) ? o.filter(Boolean) : []);
  const feats = liste(P(a.fonctions)), cmds = liste(a.commandes);
  const rels = (pub ? [lt] : []).concat(liste(a.history).filter(r => r.version));

  const bouton = pub ? zipLien(a, lt, 'bt g', `${I('down')}${t('dl')}<small>${fmtSize(lt.taille)}</small>`) : `<span class="bt off">${t('soon')}</span>`;
  poser($('#fTete'), `${tuile(a)}<div><h1>${esc(nom(a))}</h1><p>${esc(P(a['résumé']))}</p></div>`);
  poser($('#fDl'), bouton);
  const kv = (k, v) => (v ? `<dt>${t(k)}</dt><dd>${v}</dd>` : '');
  poser($('#fSide'), `${bouton}<dl>${kv('ver', pub ? esc(lt.version) : t('wipShort'))}${kv('upd', pub ? fmtDate(lt.date, true) : '')}${kv('gam', gameText(lt.jeux))}${kv('langs', langText(a))}${kv('catg', catLabel(a['catégorie']))}${kv('dossier', `<code>${esc(a.id)}</code>`)}${kv('lic', esc(P(a.licence)) || t('licV'))}</dl>
  ${pub && lt.sha256 ? `<div class="hs">${t('hashHint')}<button type="button" data-copy="sha" title="${esc(lt.sha256)}" aria-label="${esc(t('copyHash'))}"><code id="sha">${esc(lt.sha256)}</code>${I('copier')}</button></div>` : ''}
  ${pub ? `<a class="rl" href="${REPO}/releases/tag/${encodeURIComponent(a.id + '-' + lt.version)}" rel="noopener">${I('lien')}${t('relPage')}</a>` : ''}`);

  // Captures : en haut ; sans capture, la fiche commence par les onglets.
  vues = shotsOf(a).map((s, i) => ({ s, src: imgUrl(s.src), leg: P(s['légende']) || '', cap: P(s['légende']) || (t('shot') + ' ' + (i + 1)) }));
  poser($('#fGal'), vues.length ? `<button class="big im" id="big" type="button"></button><p class="leg"><span id="legT"></span><span id="legN"></span></p>${vues.length > 1 ? `<div class="th" id="th">${vues.map((v, i) => `<button type="button" data-n="${i}" aria-label="${esc(v.cap)}"><img loading="lazy" decoding="async" alt="" width="106" height="64" src="${esc(miniOf(v.s))}"></button>`).join('')}</div>` : ''}` : '');
  if (vues.length) montrer(Math.min(vueN, vues.length - 1), false);

  const onglets = pub ? ['desc', 'rel', 'inst', 'help'] : ['desc', 'help'];
  if (!onglets.includes(tab)) tab = 'desc';
  poser($('#tabs'), onglets.map(k => `<button type="button" role="tab" id="tab-${k}" data-t="${k}" aria-controls="tp-${k}">${t('tab_' + k)}</button>`).join(''));
  poser($('#tp-desc'), `${feats.length ? `<div class="fx">${feats.map(f => `<div>${I('ok')}<span><b>${esc(f.titre)}</b><span>${esc(f.texte)}</span></span></div>`).join('')}</div>` : `<p>${pub ? esc(P(a['résumé'])) : t('wip')}</p>`}
  ${cmds.length ? `<div class="cm"><h2>${t('cmds')}</h2>${cmds.map(c => `<div><code>${esc(c.commande)}</code><span>${esc(P(c))}</span></div>`).join('')}</div>` : ''}`);
  poser($('#tp-rel'), rels.map((r, i) => `<div class="vr"><b>${esc(r.version)}</b>${i === 0 && pub ? `<span class="der">${t('latest')}</span>` : ''}<small>${[fmtDate(r.date, true), fmtSize(r.taille), gameText(r.jeux)].join(' · ')}</small><ul>${nouveautes(r).map(x => `<li>${esc(x)}</li>`).join('')}</ul>${zipLien(a, r, 'bt s', `${I('down')}zip`, `${t('dl')} ${nom(a)} ${r.version}`)}</div>`).join(''));
  poser($('#tp-inst'), pub ? `<div class="box"><p>${t('drU')}</p>${updBouton('dlu')}</div>${aLaMain('t1f')}<p><a class="lien" href="install.html#manuel">${t('fullGuide')}</a></p>` : '');
  ouvrirOnglet(tab);
  if (allerAide) { allerAide = false; $('#tabs').scrollIntoView({ behavior: 'instant' }); $('#tab-help').scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' }); }

  const lien = (d, x) => (x ? `<a class="bt" href="${ficheUrl(x)}">${d < 0 ? I('gauche') : ''}<span>${esc(nom(x))}</span>${d > 0 ? I('droite') : ''}</a>` : '');
  poser($('#fNav'), tous.length > 1 ? lien(-1, tous[(n - 1 + tous.length) % tous.length]) + lien(1, tous[(n + 1) % tous.length]) : '');
}
function ouvrirOnglet(k) {
  const change = k !== tab; tab = k;
  marquerOnglet($('#tabs'), k);
  if (k === 'help' && ficheA) mountComments(ficheA);
  if (change && !RM.matches) $('#tp-' + k).animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' });
}
const position = () => (vues.length > 1 ? `${vueN + 1} / ${vues.length}` : '');
function montrer(i, anime = true) {
  const b = $('#big'), v = vues[vueN = i];
  b.className = 'big im' + forme(v.s, 1.5, 2, 0);
  b.setAttribute('aria-label', `${t('zoom')} : ${v.cap}`);
  poser(b, image(v.s, v.src, '', ' fetchpriority="high"'));
  if (anime && !RM.matches) $$('img', b)[1].animate([{ opacity: 0, transform: 'scale(1.03)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
  $('#legT').textContent = v.leg; $('#legN').textContent = position();
  $$('#th button').forEach((x, j) => { x.classList.toggle('on', j === i); x.setAttribute('aria-current', j === i); });
}
function agrandir() {
  const rendu = () => {
    const v = vues[vueN], img = $('#lbImg');
    img.src = v.src; img.alt = v.cap;
    $('#lbCap').textContent = [v.leg, position()].filter(Boolean).join(' — ');
    [1, -1].forEach(d => { new Image().src = vues[(vueN + d + vues.length) % vues.length].src; });   // voisines chargées d'avance
  };
  const va = d => { montrer((vueN + d + vues.length) % vues.length, false); rendu(); };
  const seul = vues.length < 2;
  ouvrir('cap', `<div class="lb" data-fond>${croix()}<figure data-fond><img id="lbImg" alt=""><figcaption id="lbCap" role="status"></figcaption></figure>${seul ? '' : `<button class="ar g" type="button" data-d="-1" aria-label="${t('lbPrev')}">${I('gauche')}</button><button class="ar d" type="button" data-d="1" aria-label="${t('lbNext')}">${I('droite')}</button>`}</div>`, {
    label: t('shot'),
    touche: e => { if (!seul && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); va(e.key === 'ArrowLeft' ? -1 : 1); } },
  });
  $$('.ar', dlg).forEach(b => b.addEventListener('click', () => va(+b.dataset.d)));
  rendu();
}
if (PAGE === 'addon') {
  brancherOnglets($('#tabs'), ouvrirOnglet);
  $('#fGal').addEventListener('click', e => {
    const m = e.target.closest('#th button');
    if (m) montrer(+m.dataset.n); else if (e.target.closest('#big')) agrandir();
  });
  addEventListener('hashchange', () => { if (location.hash === '#comments' && ficheA) { ouvrirOnglet('help'); $('#comments').scrollIntoView(); } });
}

/* ---------- commentaires : giscus, une Discussion GitHub par addon (clé = id) ---------- */
/* Chargé UNE fois par page, à l'ouverture de son onglet ; au changement de langue, on prévient l'iframe au lieu de la recréer. */
const GISCUS = { repo: 'guildarks/addons', 'repo-id': 'R_kgDOWa3cAw', category: 'Announcements', 'category-id': 'DIC_kwDOWa3cA84DOAwo' };
let gLang = '', gPret = false;   // langue donnée à giscus ; prêt = son cadre nous a déjà parlé
function giscusLangue() {
  const fr = $('#comments iframe.giscus-frame');
  if (!fr || !gPret || gLang === L) return;
  gLang = L; fr.contentWindow.postMessage({ giscus: { setConfig: { lang: L } } }, 'https://giscus.app');
}
addEventListener('message', e => { if (e.origin === 'https://giscus.app') { gPret = true; giscusLangue(); } });
function mountComments(a) {
  const box = $('#comments');
  // Formulaire sans compte (Tally) : addon et version pré-remplis par ses champs cachés « addon » et « version ».
  const rep = $('#cmRep');
  if (rep && REPORT_URL) {
    const u = new URL(REPORT_URL);
    u.searchParams.set('addon', a.id); u.searchParams.set('version', (a.latest && a.latest.version) || '');
    $('#cmRepBtn').href = u.href; rep.hidden = false;
  }
  if (box.querySelector('script[data-repo]')) { giscusLangue(); return; }
  gLang = L;
  // Thème doré servi par le site (CORS ouvert sur GitHub Pages) ; en local (file://), thème sombre de giscus.
  const theme = location.protocol === 'https:' ? new URL('assets/giscus.css', location.href).href : 'transparent_dark';
  const s = document.createElement('script');
  s.src = 'https://giscus.app/client.js'; s.async = true; s.crossOrigin = 'anonymous';
  Object.entries(Object.assign({}, GISCUS, { mapping: 'specific', term: a.id, strict: '1', 'reactions-enabled': '1',
    'emit-metadata': '0', 'input-position': 'top', theme, lang: L, loading: 'lazy' })).forEach(([k, v]) => s.setAttribute('data-' + k, v));
  box.appendChild(s);
}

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
  const im = $('.im:not(.vide)', c), io = $('.cb .io', c) || $('.io', c);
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
  if (PAGE === 'addons' && act.navigationType === 'push') c.scrollIntoView({ block: 'center', behavior: 'instant' });
  relier(c, e.viewTransition);
});

/* ---------- rendu selon la langue ---------- */
function renderPage() {
  if (palRendu && ovNom === 'pal') palRendu();
  if (PAGE === 'install') renderInstall();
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
/* Page ressortie telle quelle par le bouton Retour : la langue a pu changer entre-temps. */
addEventListener('pageshow', e => {
  const v = lire('localStorage', 'gd-lang');
  if (e.persisted && (v === 'fr' || v === 'en') && v !== L) { L = v; applyLang(); }
});
$('#ftRep').insertAdjacentHTML('afterend', `<a id="ftCafe" ${KOFI}>${I('tasse')}<span data-i="cafe"></span></a>`);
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
  if (PAGE === 'home') ['#desk', '#secNew', '#uw'].forEach(s => { $(s).hidden = true; });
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
$$('[data-des]').forEach(e => { e.innerHTML = des(e.dataset.des); });
applyLang();
renderUpdater();
fetch('addons.json', { cache: 'no-cache' })
  .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
  .then(txt => {
    if (txt === vu) return;
    charger(txt);
    if (errCharge) { errCharge = null; if (PAGE === 'home') ['#desk', '#uw'].forEach(s => { $(s).hidden = false; }); if ($('#err')) $('#err').remove(); }
    ecrire('sessionStorage', CACHE, rendre() ? txt : '');
  })
  .catch(err => { if (DATA) console.error(err); else signaler(err); });   // sinon la copie de l'onglet reste affichée
})();
