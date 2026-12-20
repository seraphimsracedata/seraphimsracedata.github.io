/* Bewerbungs-Website: Sprachen, Seiten (Start, Werdegang, Projekte), Animationen, Kontaktformular.
   Inhalte stehen in index.html im Block <script id="inhalt">, Texte je Sprache. */
(() => {
'use strict';
const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const motion = root.classList.contains('motion');
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const slug = s => String(s || '').toLowerCase().replace(/­/g, '').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'projekt';
const paras = t => String(t || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);

/* ---------- Sprachen ---------- */
const LANGS = ['de', 'en', 'nl', 'it', 'fr', 'es'];
const UI = {
 de: { view: 'Ansehen', nav_about: 'Über mich', nav_skills: 'Skills', nav_career: 'Werdegang', nav_projects: 'Projekte', nav_contact: 'Kontakt', menu: 'Menü', close: 'Schließen', lang: 'Sprache wählen',
  badge: 'Mehr über mich · Mehr über mich · ', badge_aria: 'Nach unten zu Über mich',
  h_about: 'Über *mich*', h_skills: 'Meine *Skills*', h_career: 'Mein *Werdegang*', h_projects: 'Meine *Projekte*', h_hobbies: 'In meiner *Freizeit*', h_contact: 'Sprechen *wir.*',
  tk_career_btn: 'Werdegang ansehen', tk_projects_btn: 'Projekte ansehen', cv_next: 'Als Nächstes', cv_contact: 'Kontakt aufnehmen', cv_hint: 'Weiter scrollen',
  pj_sub: 'Jede Karte führt zu einem Projekt mit Details und Fotos.', pj_view: 'Projekt ansehen', pj_back: 'Alle Projekte', pj_prev: 'Vorheriges Projekt', pj_next: 'Nächstes Projekt', car_prev: 'Vorherige Karte', car_next: 'Nächste Karte',
  copy: 'Adresse kopieren', copied: 'Kopiert!', copy_fail: 'Bitte markieren und kopieren',
  f_title: 'Nachricht schreiben', f_name: 'Name', f_mail: 'E-Mail', f_msg: 'Nachricht', f_note: 'Ihre Angaben verwende ich nur, um Ihre Nachricht zu beantworten. Mehr dazu in der {Datenschutzerklärung}.',
  f_send: 'Nachricht senden', f_fill: 'Bitte füllen Sie Name, eine gültige E-Mail-Adresse und Ihre Nachricht aus.', f_nokey: 'Das Kontaktformular ist noch nicht aktiv. Bitte versuchen Sie es in Kürze noch einmal.',
  f_sending: 'Wird gesendet …', f_ok: 'Danke! Ihre Nachricht ist angekommen. Ich melde mich so bald wie möglich.', f_err: 'Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal.',
  time_suffix: ' Uhr', top: 'Nach oben ↑', legal: 'Impressum', privacy: 'Datenschutz', photo_alt: 'Porträt von Hattie Seraphim Schwarz',
  ps_label: 'So lief das Projekt', result: 'Das *Ergebnis*', docs_h: 'Dokumentation', docs_t: 'Zu diesem Projekt gibt es eine ausführliche Dokumentation. Ich schicke sie Ihnen gern auf Anfrage.', docs_btn: 'Dokumentation anfragen', docs_msg: 'Guten Tag Frau Schwarz, ich interessiere mich für die Dokumentation zum Projekt „{p}“.', cv_req: 'Lebenslauf anfragen', cv_msg: 'Guten Tag Frau Schwarz, ich würde gern Ihren Lebenslauf erhalten.' },
 en: { view: 'View', nav_about: 'About me', nav_skills: 'Skills', nav_career: 'Career', nav_projects: 'Projects', nav_contact: 'Contact', menu: 'Menu', close: 'Close', lang: 'Choose language',
  badge: 'More about me · More about me · ', badge_aria: 'Scroll down to About me',
  h_about: 'About *me*', h_skills: 'My *skills*', h_career: 'My *career*', h_projects: 'My *projects*', h_hobbies: 'In my *free time*', h_contact: "Let's *talk.*",
  tk_career_btn: 'View career', tk_projects_btn: 'View projects', cv_next: 'Next up', cv_contact: 'Get in touch', cv_hint: 'Keep scrolling',
  pj_sub: 'Each card leads to a project with details and photos.', pj_view: 'View project', pj_back: 'All projects', pj_prev: 'Previous project', pj_next: 'Next project', car_prev: 'Previous card', car_next: 'Next card',
  copy: 'Copy address', copied: 'Copied!', copy_fail: 'Please select and copy',
  f_title: 'Write a message', f_name: 'Name', f_mail: 'Email', f_msg: 'Message', f_note: 'I only use your details to reply to your message. More in the {privacy policy} (in German).',
  f_send: 'Send message', f_fill: 'Please enter your name, a valid email address and your message.', f_nokey: 'The contact form is not active yet. Please try again shortly.',
  f_sending: 'Sending …', f_ok: 'Thank you! Your message has arrived. I will get back to you as soon as possible.', f_err: "Sorry, that didn't work. Please try again later.",
  time_suffix: '', top: 'Back to top ↑', legal: 'Legal notice', privacy: 'Privacy policy', photo_alt: 'Portrait of Hattie Seraphim Schwarz',
  ps_label: 'How the project went', result: 'The *result*', docs_h: 'Documentation', docs_t: 'There is detailed documentation for this project. I am happy to send it to you on request.', docs_btn: 'Request documentation', docs_msg: 'Hello Ms Schwarz, I am interested in the documentation for the project “{p}”.', cv_req: 'Request CV', cv_msg: 'Hello Ms Schwarz, I would like to receive your CV.' },
 nl: { view: 'Bekijken', nav_about: 'Over mij', nav_skills: 'Vaardigheden', nav_career: 'Loopbaan', nav_projects: 'Projecten', nav_contact: 'Contact', menu: 'Menu', close: 'Sluiten', lang: 'Taal kiezen',
  badge: 'Meer over mij · Meer over mij · ', badge_aria: 'Naar beneden naar Over mij',
  h_about: 'Over *mij*', h_skills: 'Mijn *vaardigheden*', h_career: 'Mijn *loopbaan*', h_projects: 'Mijn *projecten*', h_hobbies: 'In mijn *vrije tijd*', h_contact: 'Laten we *praten.*',
  tk_career_btn: 'Loopbaan bekijken', tk_projects_btn: 'Projecten bekijken', cv_next: 'Volgende stap', cv_contact: 'Contact opnemen', cv_hint: 'Verder scrollen',
  pj_sub: "Elke kaart leidt naar een project met details en foto's.", pj_view: 'Project bekijken', pj_back: 'Alle projecten', pj_prev: 'Vorig project', pj_next: 'Volgend project', car_prev: 'Vorige kaart', car_next: 'Volgende kaart',
  copy: 'Adres kopiëren', copied: 'Gekopieerd!', copy_fail: 'Selecteer en kopieer het adres',
  f_title: 'Bericht schrijven', f_name: 'Naam', f_mail: 'E-mail', f_msg: 'Bericht', f_note: 'Ik gebruik uw gegevens alleen om uw bericht te beantwoorden. Meer hierover in de {privacyverklaring} (in het Duits).',
  f_send: 'Bericht versturen', f_fill: 'Vul uw naam, een geldig e-mailadres en uw bericht in.', f_nokey: 'Het contactformulier is nog niet actief. Probeer het straks opnieuw.',
  f_sending: 'Wordt verzonden …', f_ok: 'Bedankt! Uw bericht is aangekomen. Ik neem zo snel mogelijk contact met u op.', f_err: 'Dat is helaas niet gelukt. Probeer het later opnieuw.',
  time_suffix: ' uur', top: 'Naar boven ↑', legal: 'Colofon', privacy: 'Privacy', photo_alt: 'Portret van Hattie Seraphim Schwarz',
  ps_label: 'Zo verliep het project', result: 'Het *resultaat*', docs_h: 'Documentatie', docs_t: 'Bij dit project hoort uitgebreide documentatie. Op aanvraag stuur ik die u graag toe.', docs_btn: 'Documentatie aanvragen', docs_msg: 'Goedendag mevrouw Schwarz, ik ben geïnteresseerd in de documentatie van het project ‘{p}’.', cv_req: 'Cv aanvragen', cv_msg: 'Goedendag mevrouw Schwarz, ik zou graag uw cv ontvangen.' },
 it: { view: 'Vedi', nav_about: 'Chi sono', nav_skills: 'Competenze', nav_career: 'Percorso', nav_projects: 'Progetti', nav_contact: 'Contatti', menu: 'Menu', close: 'Chiudi', lang: 'Scegli la lingua',
  badge: 'Scopri di più · Scopri di più · ', badge_aria: 'Scorri fino a Chi sono',
  h_about: 'Chi *sono*', h_skills: 'Le mie *competenze*', h_career: 'Il mio *percorso*', h_projects: 'I miei *progetti*', h_hobbies: 'Nel mio *tempo libero*', h_contact: 'Restiamo *in contatto.*',
  tk_career_btn: 'Vedi il percorso', tk_projects_btn: 'Vedi i progetti', cv_next: 'Prossima tappa', cv_contact: 'Contattami', cv_hint: 'Continua a scorrere',
  pj_sub: 'Ogni scheda porta a un progetto con dettagli e foto.', pj_view: 'Vedi il progetto', pj_back: 'Tutti i progetti', pj_prev: 'Progetto precedente', pj_next: 'Progetto successivo', car_prev: 'Scheda precedente', car_next: 'Scheda successiva',
  copy: 'Copia indirizzo', copied: 'Copiato!', copy_fail: "Seleziona e copia l'indirizzo",
  f_title: 'Scrivimi', f_name: 'Nome', f_mail: 'E-mail', f_msg: 'Messaggio', f_note: "Uso i Suoi dati solo per rispondere al Suo messaggio. Maggiori informazioni nell'{informativa sulla privacy} (in tedesco).",
  f_send: 'Invia messaggio', f_fill: 'Inserisca il Suo nome, un indirizzo e-mail valido e il messaggio.', f_nokey: 'Il modulo di contatto non è ancora attivo. Riprovi tra poco.',
  f_sending: 'Invio in corso …', f_ok: 'Grazie! Il Suo messaggio è arrivato. Le risponderò il prima possibile.', f_err: 'Purtroppo non ha funzionato. Riprovi più tardi.',
  time_suffix: '', top: 'Torna su ↑', legal: 'Note legali', privacy: 'Privacy', photo_alt: 'Ritratto di Hattie Seraphim Schwarz',
  ps_label: "Com'è andato il progetto", result: 'Il *risultato*', docs_h: 'Documentazione', docs_t: 'Per questo progetto esiste una documentazione dettagliata. Gliela invio volentieri su richiesta.', docs_btn: 'Richiedi la documentazione', docs_msg: 'Buongiorno signora Schwarz, sono interessato/a alla documentazione del progetto «{p}».', cv_req: 'Richiedi il CV', cv_msg: 'Buongiorno signora Schwarz, vorrei ricevere il Suo CV.' },
 fr: { view: 'Voir', nav_about: 'À propos', nav_skills: 'Compétences', nav_career: 'Parcours', nav_projects: 'Projets', nav_contact: 'Contact', menu: 'Menu', close: 'Fermer', lang: 'Choisir la langue',
  badge: 'En savoir plus · En savoir plus · ', badge_aria: 'Descendre vers À propos',
  h_about: 'À *propos*', h_skills: 'Mes *compétences*', h_career: 'Mon *parcours*', h_projects: 'Mes *projets*', h_hobbies: 'Mon *temps libre*', h_contact: 'Parlons-*en.*',
  tk_career_btn: 'Voir le parcours', tk_projects_btn: 'Voir les projets', cv_next: 'Prochaine étape', cv_contact: 'Me contacter', cv_hint: 'Continuez à défiler',
  pj_sub: 'Chaque carte mène à un projet avec détails et photos.', pj_view: 'Voir le projet', pj_back: 'Tous les projets', pj_prev: 'Projet précédent', pj_next: 'Projet suivant', car_prev: 'Carte précédente', car_next: 'Carte suivante',
  copy: "Copier l'adresse", copied: 'Copié !', copy_fail: 'Veuillez sélectionner et copier',
  f_title: 'Écrire un message', f_name: 'Nom', f_mail: 'E-mail', f_msg: 'Message', f_note: "J'utilise vos données uniquement pour répondre à votre message. Plus d'informations dans la {politique de confidentialité} (en allemand).",
  f_send: 'Envoyer le message', f_fill: 'Veuillez indiquer votre nom, une adresse e-mail valide et votre message.', f_nokey: "Le formulaire de contact n'est pas encore actif. Veuillez réessayer dans un instant.",
  f_sending: 'Envoi en cours …', f_ok: 'Merci ! Votre message est bien arrivé. Je vous répondrai dès que possible.', f_err: "Malheureusement, cela n'a pas fonctionné. Veuillez réessayer plus tard.",
  time_suffix: '', top: 'Haut de page ↑', legal: 'Mentions légales', privacy: 'Confidentialité', photo_alt: 'Portrait de Hattie Seraphim Schwarz',
  ps_label: 'Le déroulement du projet', result: 'Le *résultat*', docs_h: 'Documentation', docs_t: "Ce projet dispose d'une documentation détaillée. Je vous l'envoie volontiers sur demande.", docs_btn: 'Demander la documentation', docs_msg: 'Bonjour Madame Schwarz, je suis intéressé(e) par la documentation du projet «\u00a0{p}\u00a0».', cv_req: 'Demander le CV', cv_msg: 'Bonjour Madame Schwarz, je souhaiterais recevoir votre CV.' },
 es: { view: 'Ver', nav_about: 'Sobre mí', nav_skills: 'Habilidades', nav_career: 'Trayectoria', nav_projects: 'Proyectos', nav_contact: 'Contacto', menu: 'Menú', close: 'Cerrar', lang: 'Elegir idioma',
  badge: 'Más sobre mí · Más sobre mí · ', badge_aria: 'Bajar a Sobre mí',
  h_about: 'Sobre *mí*', h_skills: 'Mis *habilidades*', h_career: 'Mi *trayectoria*', h_projects: 'Mis *proyectos*', h_hobbies: 'En mi *tiempo libre*', h_contact: 'Contacte *conmigo.*',
  tk_career_btn: 'Ver trayectoria', tk_projects_btn: 'Ver proyectos', cv_next: 'Próxima etapa', cv_contact: 'Ponerse en contacto', cv_hint: 'Seguir desplazando',
  pj_sub: 'Cada tarjeta lleva a un proyecto con detalles y fotos.', pj_view: 'Ver proyecto', pj_back: 'Todos los proyectos', pj_prev: 'Proyecto anterior', pj_next: 'Proyecto siguiente', car_prev: 'Tarjeta anterior', car_next: 'Tarjeta siguiente',
  copy: 'Copiar dirección', copied: '¡Copiado!', copy_fail: 'Seleccione y copie la dirección',
  f_title: 'Escribir un mensaje', f_name: 'Nombre', f_mail: 'Correo electrónico', f_msg: 'Mensaje', f_note: 'Solo utilizo sus datos para responder a su mensaje. Más información en la {política de privacidad} (en alemán).',
  f_send: 'Enviar mensaje', f_fill: 'Indique su nombre, un correo electrónico válido y su mensaje.', f_nokey: 'El formulario de contacto aún no está activo. Vuelva a intentarlo en breve.',
  f_sending: 'Enviando …', f_ok: '¡Gracias! Su mensaje ha llegado. Le responderé lo antes posible.', f_err: 'Lo sentimos, no ha funcionado. Vuelva a intentarlo más tarde.',
  time_suffix: '', top: 'Volver arriba ↑', legal: 'Aviso legal', privacy: 'Privacidad', photo_alt: 'Retrato de Hattie Seraphim Schwarz',
  ps_label: 'Así fue el proyecto', result: 'El *resultado*', docs_h: 'Documentación', docs_t: 'Este proyecto cuenta con una documentación detallada. Se la envío con gusto si me la solicita.', docs_btn: 'Solicitar documentación', docs_msg: 'Buenos días, Sra. Schwarz: me interesa la documentación del proyecto «{p}».', cv_req: 'Solicitar CV', cv_msg: 'Buenos días, Sra. Schwarz: me gustaría recibir su CV.' }
};

let D = {};
try { D = JSON.parse($('#inhalt').textContent); } catch (e) { console.error('Inhalt konnte nicht gelesen werden', e); }

function pickLang() {
  let l = null;
  try { l = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (!LANGS.includes(l)) { try { l = localStorage.getItem('lang'); } catch (e) {} }
  if (!LANGS.includes(l)) l = (navigator.languages || [navigator.language || 'de']).map(x => String(x).slice(0, 2).toLowerCase()).find(x => LANGS.includes(x));
  return LANGS.includes(l) ? l : 'de';
}
let lang = pickLang();
const ok = x => x != null && x !== '' && !(Array.isArray(x) && !x.length);
/* Text in der aktuellen Sprache, sonst Deutsch */
const tv = (v, l = lang) => {
  if (v == null) return '';
  if (typeof v !== 'object' || Array.isArray(v)) return v;
  return ok(v[l]) ? v[l] : ok(v.de) ? v.de : (Object.values(v).find(ok) ?? '');
};
const u = k => (UI[lang] && UI[lang][k] != null) ? UI[lang][k] : (UI.de[k] ?? k);
const emh = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');

/* ---------- Grafiken für Projekte ohne Foto ---------- */
const VIS = {
  zeit: '<svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="500" height="300" fill="#20241a"/><rect x="70" y="56" width="250" height="210" rx="14" fill="#efefe7"/><rect x="70" y="56" width="250" height="38" rx="14" fill="#d2ff00"/><rect x="70" y="80" width="250" height="14" fill="#d2ff00"/><g fill="#14160f"><rect x="88" y="66" width="90" height="12" rx="6"/><rect x="124" y="113" width="150" height="14" rx="7"/><rect x="124" y="145" width="132" height="14" rx="7"/><rect x="124" y="177" width="160" height="14" rx="7"/><rect x="124" y="209" width="120" height="14" rx="7"/><rect x="124" y="241" width="96" height="14" rx="7" opacity=".35"/></g><g fill="#14160f" opacity=".45"><circle cx="98" cy="120" r="6"/><circle cx="98" cy="152" r="6"/><circle cx="98" cy="184" r="6"/><circle cx="98" cy="216" r="6"/><circle cx="98" cy="248" r="6"/></g><rect x="340" y="96" width="120" height="150" rx="10" fill="#14160f" stroke="#efefe7" stroke-opacity=".5" stroke-width="2"/><rect x="356" y="114" width="88" height="10" rx="5" fill="#d2ff00"/><g fill="#efefe7" opacity=".55"><rect x="356" y="138" width="88" height="8" rx="4"/><rect x="356" y="158" width="88" height="8" rx="4"/><rect x="356" y="178" width="88" height="8" rx="4"/></g><circle cx="366" cy="222" r="6" fill="#d2ff00"/><circle cx="386" cy="222" r="6" fill="#d2ff00"/><circle cx="406" cy="222" r="6" fill="#efefe7" opacity=".3"/><path d="M320 170H340" stroke="#d2ff00" stroke-width="3" stroke-dasharray="4 4"/></svg>',
  tele: '<svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="500" height="300" fill="#20241a"/><path d="M0 60H500M0 120H500M0 180H500M0 240H500M100 0V300M200 0V300M300 0V300M400 0V300" stroke="#343a2a"/><polyline fill="none" stroke="#efefe7" stroke-opacity=".45" stroke-width="3" stroke-dasharray="8 8" points="0,214 40,96 90,80 130,190 170,206 210,120 260,92 300,96 340,178 380,196 420,110 470,100 500,150"/><polyline fill="none" stroke="#d2ff00" stroke-width="4" stroke-linejoin="round" points="0,220 40,90 90,70 125,180 165,200 205,110 255,84 300,88 335,170 375,190 415,100 470,88 500,140"/><circle cx="255" cy="84" r="8" fill="#d2ff00"/><g fill="none" stroke="#d2ff00" stroke-width="3"><circle cx="440" cy="250" r="26"/><circle cx="440" cy="250" r="6"/><path d="M440 224v20M418 262l16-9M462 262l-16-9"/></g></svg>',
  rollout: '<svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="500" height="300" fill="#20241a"/><g transform="translate(60 92)"><path d="M18 0H142A10 10 0 0 1 152 10V96H8V10A10 10 0 0 1 18 0Z" fill="#14160f" stroke="#efefe7" stroke-opacity=".5" stroke-width="3"/><rect x="18" y="10" width="124" height="76" fill="#2d3421"/><path d="M-8 96H168L158 112H2Z" fill="#efefe7"/><path d="M60 48L74 60L100 34" fill="none" stroke="#d2ff00" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(290 92)"><path d="M18 0H142A10 10 0 0 1 152 10V96H8V10A10 10 0 0 1 18 0Z" fill="#14160f" stroke="#efefe7" stroke-opacity=".5" stroke-width="3"/><rect x="18" y="10" width="124" height="76" fill="#2d3421"/><rect x="30" y="56" width="100" height="10" rx="5" fill="#efefe7" opacity=".25"/><rect x="30" y="56" width="64" height="10" rx="5" fill="#d2ff00"/><path d="M-8 96H168L158 112H2Z" fill="#efefe7"/></g><path d="M222 150H278M266 140L278 150L266 160" fill="none" stroke="#d2ff00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  generic: '<svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="500" height="300" fill="#20241a"/><path d="M0 75H500M0 150H500M0 225H500" stroke="#343a2a"/><path d="M40 230L140 150L230 190L330 90L460 120" fill="none" stroke="#d2ff00" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="140" cy="150" r="9" fill="#d2ff00"/><circle cx="330" cy="90" r="9" fill="#d2ff00"/></svg>'
};
const ICONS = {
  tacho: '<path d="M12 58a28 28 0 1 1 56 0"/><path d="M40 58L55 36"/><circle cx="40" cy="58" r="5"/><path d="M18 48h5M57 48h5M40 26v5M24 34l4 4M56 34l-4 4"/>',
  stift: '<path d="M54 10L70 26L30 66L12 70L16 52Z"/><path d="M46 18L62 34"/><path d="M16 52L30 66"/>',
  controller: '<path d="M24 24H56C66 24 72 34 72 46C72 56 66 60 60 60C54 60 52 52 46 52H34C28 52 26 60 20 60C14 60 8 56 8 46C8 34 14 24 24 24Z"/><path d="M22 34V46M16 40H28"/><circle cx="54" cy="36" r="2.5"/><circle cx="60" cy="44" r="2.5"/>',
  kamera: '<rect x="8" y="24" width="64" height="44" rx="6"/><circle cx="40" cy="46" r="13"/><path d="M26 24L32 14H48L54 24"/>',
  buch: '<path d="M40 20C32 14 20 12 10 14V64C20 62 32 64 40 70C48 64 60 62 70 64V14C60 12 48 14 40 20Z"/><path d="M40 20V70"/>',
  musik: '<path d="M30 60V18L66 10V52"/><circle cx="22" cy="60" r="8"/><circle cx="58" cy="52" r="8"/>',
  ball: '<circle cx="40" cy="40" r="30"/><path d="M40 26L53 35L48 50H32L27 35Z"/>',
  stern: '<path d="M40 8L48 32L72 40L48 48L40 72L32 48L8 40L32 32Z"/>'
};
const STAR = '<svg viewBox="0 0 24 24"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"/></svg>';

/* Fotos, die im Bearbeiten-Modus hochgeladen, aber noch nicht gespeichert sind */
const blobs = {};
const src = p => blobs[p] || p;
const tags = t => { const a = tv(t); return (a && a.length) ? '<ul class="tags">' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : ''; };
const coverOf = p => p.cover || (p.result && p.result.src) || (p.images && p.images[0] && p.images[0].src) || 'vis:generic';
const coverHTML = p => {
  const c = coverOf(p);
  if (c.startsWith('vis:')) return VIS[c.slice(4)] || VIS.generic;
  const im = (p.images || []).concat(p.result ? [p.result] : []).find(i => i.src === c) || {};
  return '<img src="' + esc(src(c)) + '" alt="' + esc(tv(im.caption) || tv(p.title)) + '" loading="lazy" decoding="async">';
};
const imgTag = (im, alt) => '<img src="' + esc(src(im.src)) + '" alt="' + esc(tv(im.caption) || alt) + '"' + (im.w ? ' width="' + (+im.w) + '" height="' + (+im.h) + '"' : '') + ' loading="lazy" decoding="async">';
const yearTag = w => { const ys = String(w || '').match(/\d{4}/g) || []; return ys.length > 1 ? ys[0] + '–' + ys[ys.length - 1].slice(2) : (ys[0] || ''); };
const setText = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t ?? ''; };

/* ---------- Inhalte anzeigen ---------- */
function render() {
  const h = D.hero || {};
  setText('hero-role', tv(h.role)); setText('hero-intro', tv(h.intro)); setText('hero-status', tv(h.status));

  const words = (tv(D.marquee) || []).map(w => '<i>' + esc(w) + '</i>' + STAR).join('');
  $('#mq').innerHTML = '<span>' + words + '</span><span>' + words + '</span>';

  const a = D.about || {};
  setText('about-lead', tv(a.lead)); setText('about-text', tv(a.text));
  $('#about-photo').src = src(a.photo || 'foto.jpg');
  $('#facts').innerHTML = (a.facts || []).map(f =>
    '<div><dt>' + esc(tv(f.label)) + '</dt><dd>' + esc(tv(f.value)) + '<small>' + esc(tv(f.note)) + '</small></dd></div>').join('');

  const tk = D.teaser || {};
  setText('tk-career', tv(tk.career)); setText('tk-projects', tv(tk.projects));
  $('#tk-years').innerHTML = (D.career || []).slice(0, 4).map(r => '<span>' + esc(yearTag(tv(r.when)) || '·') + '</span>').join('');
  $('#tk-fan').innerHTML = (D.projects || []).slice(0, 3).map(p => '<span>' + coverHTML(p) + '</span>').join('');

  setText('next-title', tv((D.next || {}).title)); setText('next-text', tv((D.next || {}).text));
  $('#career').innerHTML = (D.career || []).map((r, i) => {
    const imgs = r.images || [], title = tv(r.title), when = tv(r.when), kind = tv(r.kind);
    const main = imgs[0];
    const fig = '<figure class="cv-fig" data-px="' + (i % 2 ? '.07' : '-.05') + '"><figcaption>' + esc(when) + '</figcaption>' +
      (main ? imgTag(main, title) + (tv(main.caption) ? '<p class="cv-cap">' + esc(tv(main.caption)) + '</p>' : '')
            : '<div class="cv-tile v' + (i % 3) + '"><b>' + esc(yearTag(when) || '·') + '</b><span>' + esc(kind) + '</span></div>') + '</figure>';
    const more = imgs.slice(1, 3).map((im, k) => '<figure class="cv-more" data-px="' + (k ? '.13' : '-.09') + '">' + imgTag(im, title) +
      (tv(im.caption) ? '<figcaption>' + esc(tv(im.caption)) + '</figcaption>' : '') + '</figure>').join('');
    return '<article class="cv-item"><header class="cv-head"><h2 class="cv-t">' + esc(title) + '</h2><p class="cv-o">' + esc(tv(r.org)) + '</p></header>' +
      fig + '<div class="cv-text"><p>' + esc(tv(r.text)) + '</p>' + (main && kind ? '<span class="cv-k">' + esc(kind) + '</span>' : '') + '</div>' + more + '</article>';
  }).join('');

  $('#projects').innerHTML = (D.projects || []).map(p =>
    '<a class="card" href="#projekt-' + esc(p.id) + '"><div class="c-img">' + coverHTML(p) + '</div><div class="c-ov"><p class="c-m"><span>' + esc(tv(p.context)) + '</span><b>' + esc(p.year) +
    '</b></p><h3>' + esc(tv(p.title)) + '</h3><p class="c-s">' + esc(tv(p.summary)) + '</p><span class="more">' + esc(u('pj_view')) + ' <i>→</i></span></div></a>').join('');

  $('#skillgroups').innerHTML = (D.skills || []).map(g =>
    '<div><h3>' + esc(tv(g.title)) + '</h3><ul class="chips">' + (g.items || []).map(s =>
      '<li>' + esc(tv(s.name)) + (tv(s.detail) ? ' <small>' + esc(tv(s.detail)) + '</small>' : '') + '</li>').join('') + '</ul></div>').join('');

  $('#hobbies').innerHTML = (D.hobbies || []).map(x =>
    '<article><svg viewBox="0 0 80 80" aria-hidden="true">' + (ICONS[x.icon] || ICONS.stern) + '</svg><h3>' + esc(tv(x.title)) + '</h3><p>' + esc(tv(x.text)) + '</p></article>').join('');

  const c = D.contact || {};
  setText('contact-lead', tv(c.lead));
  setText('contact-status', tv((D.hero || {}).status));

  initFill(); initReveal(); collectParallax(); cvLayout(); fanLayout();
  if (openId) renderDetail(openId);
}

/* Feste Texte der Oberfläche */
function applyUI() {
  root.lang = lang;
  $$('[data-t]').forEach(e => { e.textContent = u(e.dataset.t); });
  $$('[data-th]').forEach(e => { e.innerHTML = emh(u(e.dataset.th)); });
  $$('[data-ta]').forEach(e => e.dataset.ta.split(';').forEach(p => { const [at, k] = p.split(':'); e.setAttribute(at, u(k)); }));
  $('#f-note').innerHTML = esc(u('f_note')).replace(/\{(.+?)\}/, '<a href="datenschutz.html">$1</a>');
  $$('a[href^="impressum.html"],a[href^="datenschutz.html"]').forEach(a => { a.setAttribute('href', a.getAttribute('href').split('?')[0] + '?lang=' + lang); });
  $('#lang-cur').textContent = lang.toUpperCase();
  $$('#lang-list [data-lang]').forEach(b => b.setAttribute('aria-current', String(b.dataset.lang === lang)));
  burger.textContent = root.classList.contains('open') ? u('close') : u('menu');
  document.title = (view === 'home' ? '' : u(view === 'werdegang' ? 'nav_career' : 'nav_projects') + ' – ') + 'Hattie Seraphim Schwarz';
}
function setLang(l, save) {
  if (!LANGS.includes(l)) return;
  lang = l;
  if (save) { try { localStorage.setItem('lang', l); } catch (e) {} }
  applyUI(); render(); fitAll();
}

/* ---------- Text, der sich beim Scrollen füllt ---------- */
let fills = [];
function initFill() {
  fills = [];
  if (!motion || root.classList.contains('edit')) return;
  fills = $$('.fill').map(p => {
    p.innerHTML = p.textContent.trim().split(/\s+/).map(w => '<span>' + esc(w) + '</span>').join(' ');
    return { p, s: [...p.children], n: -1 };
  });
}

/* ---------- Einfliegen beim Scrollen ---------- */
const KEEP = '.mask,.cv-nq,.fan';
let revObs = null;
function initReveal() {
  if (!motion) return;
  if (!revObs) revObs = new IntersectionObserver(es => {
    for (const e of es) {
      if (!e.isIntersecting && e.boundingClientRect.top >= 0) continue;
      if (e.boundingClientRect.width === 0) continue;
      const t = e.target; t.classList.add('in'); revObs.unobserve(t);
      if (t.classList.contains('fan')) setTimeout(() => { t.classList.add('ready'); fanLayout(); }, 1300);
      if (!t.matches(KEEP)) setTimeout(() => { t.classList.remove('rv', 'in'); t.style.transitionDelay = ''; }, 1500);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  for (const t of $$('.mask,.cv-nq,.fan,.sub,.big,.about .s,.photo,.facts>div,.sk>div,.oc>article,.contact>*,.tk-card,.cv-head,.cv-fig,.cv-text,.cv-more,.cv-next')) {
    if (t.dataset.rv) continue;
    t.dataset.rv = '1';
    if (!t.matches(KEEP)) {
      t.classList.add('rv');
      t.style.transitionDelay = ([...t.parentElement.children].indexOf(t) % 4) * 90 + 'ms';
    }
    revObs.observe(t);
  }
}

/* ---------- Parallax ---------- */
let par = [], pxs = [];
function collectParallax() { par = $$('[data-speed]').filter(el => +el.dataset.speed); pxs = $$('[data-px]'); }
function parallax(h) {
  if (!motion) return;
  if (innerWidth >= 760) for (const el of par) {
    if (!el.isConnected || !el.offsetParent) continue;
    const r = el.getBoundingClientRect(), top = r.top - (el._p || 0);
    if (top > h + 300 || top + r.height < -300) continue;
    const p = -(top + r.height / 2 - h / 2) * (+el.dataset.speed);
    el._p = p; el.style.translate = '0 ' + p.toFixed(1) + 'px';
  }
  for (const el of pxs) {
    const on = el.closest('.ps') ? psOn : cvOn;
    if (!on || !el.offsetParent) { if (el.style.translate) el.style.translate = ''; continue; }
    const r = el.getBoundingClientRect();
    if (r.right < -200 || r.left > innerWidth + 200) continue;
    el.style.translate = '0 ' + ((r.left + r.width / 2 - innerWidth / 2) * (+el.dataset.px)).toFixed(1) + 'px';
  }
}

/* ---------- Seiten ---------- */
const VIEWS = { home: 'v-home', werdegang: 'v-werdegang', projekte: 'v-projekte' };
let view = 'home';
const jump = el => { el.scrollIntoView({ behavior: 'instant', block: 'start' }); };
function wipe(mid) {
  const w = $('.wipe');
  w.className = 'wipe in';
  setTimeout(() => { mid(); w.className = 'wipe out'; setTimeout(() => { w.className = 'wipe'; }, 700); }, 520);
}
function showView(v, anchor, instant) {
  const go = () => {
    for (const [k, id] of Object.entries(VIEWS)) document.getElementById(id).hidden = k !== v;
    view = v; root.dataset.view = v;
    applyUI(); fitAll(); cvLayout(); fanLayout(); collectParallax();
    const el = anchor && document.getElementById(anchor);
    if (el) jump(el); else scrollTo({ top: 0, behavior: 'instant' });
  };
  if (v === view && !instant) {
    const el = anchor && document.getElementById(anchor);
    if (el) el.scrollIntoView({ behavior: motion ? 'smooth' : 'auto' });
    return;
  }
  if (instant || !motion) go(); else wipe(go);
}

/* ---------- Werdegang: läuft beim Scrollen seitwärts ---------- */
const cvSec = $('#cv'), cvTrack = $('#cv-track'), cvPin = $('.cv-pin');
let cvOn = false, cvMax = 0;
function cvLayout() {
  root.classList.toggle('cv-h', motion && innerWidth >= 900);
  cvOn = motion && innerWidth >= 900 && view === 'werdegang';
  if (cvOn) { cvMax = Math.max(0, cvTrack.scrollWidth - cvPin.clientWidth); cvSec.style.height = (cvMax + innerHeight) + 'px'; }
  else { cvSec.style.height = ''; cvTrack.style.transform = ''; }
}

/* ---------- Projekte: Kartenfächer ---------- */
const fan = $('#projects');
let act = -1;
function fanLayout() {
  const cards = $$('.card', fan), n = cards.length;
  const mob = innerWidth < 760;
  fan.classList.toggle('scroll', mob);
  if (mob || !n || view !== 'projekte') { fanBtns(); return; }
  const cw = cards[0].offsetWidth, ch = cards[0].offsetHeight, W = fan.clientWidth;
  const c = (n - 1) / 2, R = 1.7 * ch, S = Math.max(0, (Math.min(W, 1500) * .9 - cw) / 2);
  const tmax = c ? Math.asin(Math.min(1, S / R)) : 0, step = c ? Math.min(18 * Math.PI / 180, tmax / c) : 0;
  const ready = fan.classList.contains('ready');
  cards.forEach((card, i) => {
    const d = i - c; let ang = d * step, lift = 0, s = 1, z = 100 - Math.round(Math.abs(d) * 2);
    if (act >= 0) { if (i === act) { lift = -40; s = 1.07; z = 300; } else ang += Math.sign(i - act) * 5 * Math.PI / 180; }
    card.style.setProperty('--x', (R * Math.sin(ang)).toFixed(1) + 'px');
    card.style.setProperty('--y', (R * (1 - Math.cos(ang)) + lift).toFixed(1) + 'px');
    card.style.setProperty('--r', (ang * 180 / Math.PI).toFixed(2) + 'deg');
    card.style.setProperty('--s', s);
    card.style.zIndex = z;
    if (ready) card.style.removeProperty('--dl'); else card.style.setProperty('--dl', (Math.abs(d) * .08).toFixed(2) + 's');
    card.classList.toggle('act', i === act);
  });
  fan.classList.toggle('hov', act >= 0);
}
const setAct = i => { if (i !== act) { act = i; fanLayout(); } };
fan.addEventListener('pointerover', e => { if (fan.classList.contains('scroll')) return; const c = e.target.closest('.card'); if (c) setAct($$('.card', fan).indexOf(c)); });
fan.addEventListener('pointerleave', () => setAct(-1));
fan.addEventListener('focusin', e => { const c = e.target.closest('.card'); if (c && !fan.classList.contains('scroll')) setAct($$('.card', fan).indexOf(c)); });
fan.addEventListener('focusout', e => { if (!fan.contains(e.relatedTarget)) setAct(-1); });
const fPrev = $('#fan-prev'), fNext = $('#fan-next');
const fStep = () => { const c = $('.card', fan); return c ? c.offsetWidth + 16 : 300; };
function fanBtns() { fPrev.disabled = fan.scrollLeft < 8; fNext.disabled = fan.scrollLeft + fan.clientWidth >= fan.scrollWidth - 8; }
fPrev.addEventListener('click', () => fan.scrollBy({ left: -fStep(), behavior: motion ? 'smooth' : 'auto' }));
fNext.addEventListener('click', () => fan.scrollBy({ left: fStep(), behavior: motion ? 'smooth' : 'auto' }));
fan.addEventListener('scroll', fanBtns, { passive: true });
fan.addEventListener('keydown', e => { if (!fan.classList.contains('scroll')) return; if (e.key === 'ArrowRight') { e.preventDefault(); fNext.click(); } if (e.key === 'ArrowLeft') { e.preventDefault(); fPrev.click(); } });

/* ---------- Projektseiten ---------- */
const pd = $('#pd');
let openId = null, back = null;
function renderDetail(id) {
  const list = D.projects || [];
  const i = list.findIndex(p => p.id === id);
  if (i < 0) return false;
  const p = list[i], prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
  const title = tv(p.title), body = paras(tv(p.body)), steps = p.images || [];
  const res = p.result && p.result.src ? p.result : null;
  /* Bilderstrecke: läuft beim Scrollen von rechts nach links */
  const stepsHTML = steps.length
    ? '<section class="ps"><div class="ps-pin"><div class="ps-track"><div class="ps-intro"><p class="ps-l">' + esc(u('ps_label')) + '</p><p class="ps-arrow" aria-hidden="true">→</p></div>' +
      steps.map((im, k) => '<figure class="ps-step s' + (k % 3) + '" data-px="' + (k % 2 ? '.06' : '-.05') + '">' + imgTag(im, title) +
        (tv(im.caption) ? '<figcaption>' + paras(tv(im.caption)).map(t => '<p>' + esc(t) + '</p>').join('') + '</figcaption>' : '') + '</figure>').join('') +
      '</div></div></section>'
    : '';
  /* Ergebnis: größerer Text und Ergebnisbild */
  const onlyCover = !steps.length && !res;
  const resultHTML = (body.length || res || onlyCover)
    ? '<section class="pd-res">' + (body.length || res ? '<h2 class="pd-rh">' + emh(u('result')) + '</h2>' : '') +
      (body.length ? '<div class="pd-rt">' + body.map(t => '<p>' + esc(t) + '</p>').join('') + '</div>' : '') +
      (res ? '<figure class="pd-ri">' + imgTag(res, title) + (tv(res.caption) ? '<figcaption>' + esc(tv(res.caption)) + '</figcaption>' : '') + '</figure>'
           : onlyCover ? '<figure class="pd-ri">' + coverHTML(p) + '</figure>' : '') + '</section>'
    : '';
  const docs = p.docs ? '<aside class="pd-docs"><div><h2>' + esc(u('docs_h')) + '</h2><p>' + esc(u('docs_t')) + '</p></div><button class="btn lime" type="button" data-docs>' + esc(u('docs_btn')) + '</button></aside>' : '';
  pd.innerHTML =
    '<div class="pd-top"><button class="btn ghost" type="button" data-close>← ' + esc(u('pj_back')) + '</button><span>' + (i + 1) + ' / ' + list.length + '</span></div>' +
    '<div class="pd-in"><div class="pd-head"><h1 id="pd-title">' + esc(title) + '</h1><div><p class="meta"><span>' + esc(tv(p.context)) + '</span><b>' + esc(p.year) + '</b></p><p class="lead">' + esc(tv(p.summary)) + '</p>' + tags(p.tags) + '</div></div></div>' +
    stepsHTML +
    '<div class="pd-in pd-after">' + resultHTML + docs +
    (list.length > 1 ? '<nav class="pd-nav" aria-label="' + esc(u('nav_projects')) + '"><a href="#projekt-' + esc(prev.id) + '"><small>← ' + esc(u('pj_prev')) + '</small>' + esc(tv(prev.title)) + '</a><a href="#projekt-' + esc(next.id) + '"><small>' + esc(u('pj_next')) + ' →</small>' + esc(tv(next.title)) + '</a></nav>' : '') +
    '</div>';
  $('[data-close]', pd).addEventListener('click', () => closeDetail(false));
  const db = $('[data-docs]', pd);
  if (db) db.addEventListener('click', () => {
    $('#f-msg').value = u('docs_msg').replace('{p}', String(title).replace(/­/g, ''));
    closeDetail(false);
    setTimeout(() => { $('#form').scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'start' }); $('#f-name').focus({ preventScroll: true }); }, motion ? 400 : 0);
  });
  $$('.ps img', pd).forEach(im => { if (!im.complete) im.addEventListener('load', psLayout, { once: true }); });
  collectParallax(); psLayout();
  return true;
}
/* Bilderstrecke auf der Projektseite: seitwärts ab 900 px Breite */
let psOn = false, psMax = 0, psSec = null, psTrack = null;
function psLayout() {
  psSec = $('.ps', pd); psTrack = psSec && $('.ps-track', psSec);
  const wide = motion && innerWidth >= 900;
  pd.classList.toggle('ps-h', wide);
  psOn = !!psSec && wide;
  if (psOn) { psMax = Math.max(0, psTrack.scrollWidth - pd.clientWidth); psSec.style.height = (psMax + innerHeight) + 'px'; }
  else if (psSec) { psSec.style.height = ''; psTrack.style.transform = ''; }
}
function openDetail(id) {
  if (!renderDetail(id)) { closeDetail(true); return; }
  if (!openId) back = document.activeElement;
  openId = id;
  pd.hidden = false; root.classList.add('pd-open'); pd.scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => pd.classList.add('show')));
  $('[data-close]', pd).focus({ preventScroll: true });
}
function closeDetail(fromRoute) {
  if (!openId) return;
  openId = null; psOn = false;
  pd.classList.remove('show'); root.classList.remove('pd-open');
  setTimeout(() => { if (!openId) { pd.hidden = true; pd.innerHTML = ''; collectParallax(); } }, motion ? 900 : 0);
  if (!fromRoute && location.hash.startsWith('#projekt-')) { try { history.replaceState(null, '', location.pathname + location.search + '#projekte'); } catch (e) {} }
  if (back && back.focus && back.isConnected) back.focus({ preventScroll: true });
}

/* ---------- Bearbeiten-Modus nur bei Bedarf laden ---------- */
let edLoading = false;
function loadEditor() {
  if (window.EDITOR) { window.EDITOR.open(); return; }
  if (edLoading) return;
  edLoading = true;
  const s = document.createElement('script');
  s.src = 'bearbeiten.js';
  s.onerror = () => { edLoading = false; };
  document.body.append(s);
}

/* ---------- Adresse (#...) auswerten ---------- */
function route(first) {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === 'bearbeiten') { if (first) showView('home', null, true); loadEditor(); return; }
  if (h.startsWith('projekt-')) { showView('projekte', null, first); openDetail(h.slice(8)); return; }
  if (openId) closeDetail(true);
  if (h === 'werdegang' || h === 'projekte') { showView(h, null, first); return; }
  if (h === 'kontakt') { if (first) showView('home', 'kontakt', true); else $('#kontakt').scrollIntoView({ behavior: motion ? 'smooth' : 'auto' }); return; }
  const el = h && document.getElementById(h);
  if (el && $('#v-home').contains(el)) { showView('home', h, first); return; }
  if (first) showView('home', null, true);
}
addEventListener('hashchange', () => route(false));

/* Schnittstelle für den Bearbeiten-Modus */
window.SITE = { get data() { return D; }, set data(v) { D = v; }, get lang() { return lang; }, LANGS, tv, setLang, render, blobs, src, slug, esc, VIS, ICONS, coverOf, openDetail, closeDetail, get openId() { return openId; } };

/* ---------- Ladebildschirm ---------- */
const go = () => root.classList.remove('pre');
if (root.classList.contains('pre')) { setTimeout(go, 1350); $('.loader').addEventListener('click', go); }

/* ---------- Große Schrift auf Breite einpassen ---------- */
const fits = $$('.fit');
function fitAll() {
  for (const el of fits) {
    if (!el.offsetParent) continue;
    const fi = $('.fi', el);
    el.style.fontSize = '100px';
    const pad = parseFloat(getComputedStyle(el).paddingLeft) * 2;
    el.style.fontSize = (100 * (el.clientWidth - pad) / fi.offsetWidth) + 'px';
  }
}
addEventListener('resize', () => { fitAll(); cvLayout(); fanLayout(); if (openId) psLayout(); });
if (document.fonts) document.fonts.ready.then(() => { fitAll(); cvLayout(); fanLayout(); });

/* ---------- Menü und Sprachwahl ---------- */
const burger = $('#burger'), menu = $('#menu');
const setMenu = o => { root.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o)); burger.textContent = o ? u('close') : u('menu'); menu.inert = !o; };
menu.inert = true;
burger.addEventListener('click', () => setMenu(!root.classList.contains('open')));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
const lb = $('#lang-btn'), ll = $('#lang-list');
const setLL = o => { ll.hidden = !o; lb.setAttribute('aria-expanded', String(o)); if (o) ($('[aria-current="true"]', ll) || $('button', ll)).focus(); };
lb.addEventListener('click', e => { e.stopPropagation(); setLL(ll.hidden); });
ll.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (!b) return; setLang(b.dataset.lang, true); setLL(false); lb.focus(); });
ll.addEventListener('keydown', e => {
  const bs = $$('button', ll), i = bs.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); }
});
document.addEventListener('click', e => { if (!ll.hidden && !e.target.closest('.lang')) setLL(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!ll.hidden) { setLL(false); lb.focus(); return; } setMenu(false); if (openId) closeDetail(false); } });

/* ---------- Cursor ---------- */
const cur = $('.cur');
let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (fine) cur.classList.add('show'); }, { passive: true });
if (fine) {
  document.addEventListener('pointerleave', () => cur.classList.remove('show'));
  document.addEventListener('pointerover', e => {
    const card = e.target.closest('.card');
    cur.classList.toggle('view', !!card);
    cur.classList.toggle('big', !card && !!e.target.closest('a,button,.chips li,input,textarea'));
  });
  if (motion) $$('[data-mag]').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.translate = ((e.clientX - r.left - r.width / 2) * .22) + 'px ' + ((e.clientY - r.top - r.height / 2) * .35) + 'px'; });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}

/* ---------- Hauptschleife ---------- */
const nav = $('#nav'), mq = $('#mq');
let lastY = scrollY, mqx = 0, vel = 0, dir = 1;
const loop = () => {
  const y = scrollY, dy = y - lastY; lastY = y;
  const h = innerHeight;
  nav.classList.toggle('solid', y > 40 || view !== 'home');
  if (Math.abs(dy) > 2 && !root.classList.contains('open')) nav.classList.toggle('hide', dy > 0 && y > 320 && ll.hidden);
  if (fine) { cx += (mx - cx) * .22; cy += (my - cy) * .22; cur.style.translate = 'calc(' + cx + 'px - 50%) calc(' + cy + 'px - 50%)'; }
  if (motion) {
    if (view === 'home') {
      if (dy) dir = dy > 0 ? 1 : -1;
      vel += (Math.min(Math.abs(dy), 80) * .3 - vel) * .08;
      mqx -= dir * (.8 + vel);
      const w = mq.scrollWidth / 2;
      if (w) { if (mqx <= -w) mqx += w; if (mqx > 0) mqx -= w; }
      mq.style.transform = 'translate3d(' + mqx + 'px,0,0)';
      for (const f of fills) {
        const r = f.p.getBoundingClientRect();
        const n = Math.round(clamp((h * .85 - r.top) / (r.height + h * .35), 0, 1) * f.s.length);
        if (n !== f.n) { f.s.forEach((s, i) => s.classList.toggle('on', i < n)); f.n = n; }
      }
    }
    if (psOn && psSec && psSec.isConnected) {
      const r = psSec.getBoundingClientRect();
      const q = clamp(-r.top / Math.max(1, psSec.offsetHeight - h), 0, 1);
      psTrack.style.transform = 'translate3d(' + (-q * psMax).toFixed(1) + 'px,0,0)';
    }
    if (cvOn) {
      const top = cvSec.getBoundingClientRect().top;
      const p = clamp(-top / Math.max(1, cvSec.offsetHeight - h), 0, 1);
      cvTrack.style.transform = 'translate3d(' + (-p * cvMax).toFixed(1) + 'px,0,0)';
    }
    parallax(h);
  }
  requestAnimationFrame(loop);
};

/* ---------- Lebenslauf anfragen: füllt das Formular vor ---------- */
$('#cv-req').addEventListener('click', () => {
  $('#f-msg').value = u('cv_msg');
  $('#form').scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'start' });
  $('#f-name').focus({ preventScroll: true });
});

/* ---------- Kontaktformular (Weiterleitung per Web3Forms) ---------- */
const form = $('#form'), fst = $('#f-status'), fsend = $('#f-send');
const say = (t, cls) => { fst.textContent = t; fst.className = 'msg' + (cls ? ' ' + cls : ''); };
form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (d.botcheck) return;
  if (!String(d.name || '').trim() || !String(d.message || '').trim() || !String(d.email || '').trim() || !$('#f-mail').checkValidity()) { say(u('f_fill'), 'err'); return; }
  const key = (D.contact || {}).formKey;
  if (!key) { say(u('f_nokey'), 'err'); return; }
  fsend.disabled = true; say(u('f_sending'));
  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: key, subject: 'Neue Nachricht über deine Website von ' + d.name + ' (' + lang.toUpperCase() + ')', from_name: 'Website Hattie Schwarz', name: d.name, email: d.email, message: d.message })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.success) throw new Error(j.message || 'HTTP ' + r.status);
    form.reset(); say(u('f_ok'), 'ok');
  } catch (err) { say(u('f_err'), 'err'); }
  fsend.disabled = false;
});

/* ---------- Uhrzeit ---------- */
const clk = $('#clock');
const fmt = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' });
const tick = () => { clk.textContent = fmt.format(new Date()); };
tick(); setInterval(tick, 15000);

/* ---------- Start ---------- */
applyUI();
render();
route(true);
fitAll();
requestAnimationFrame(loop);
})();
