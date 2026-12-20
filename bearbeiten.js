/* Bearbeiten-Modus: wird nur geladen, wenn die Adresse mit #bearbeiten endet.
   Anmeldung: Passwort entschlüsselt einen GitHub-Token (gespeichert verschlüsselt in admin.json).
   Speichern: schreibt den Inhaltsblock in index.html und neue Fotos in den Ordner bilder/ als einen Commit. */
(() => {
'use strict';
const S = window.SITE;
const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const esc = S.esc;
const te = new TextEncoder(), td = new TextDecoder();
const ED = { token: null, repo: '', branch: 'main', cfg: null, dirty: false, pending: {}, tab: 'start' };
let D = S.data;

/* ---------- Aussehen ---------- */
const style = document.createElement('style');
style.textContent = `
.ed{position:fixed;top:0;right:0;bottom:0;z-index:150;width:min(460px,100%);display:flex;flex-direction:column;background:#1d2017;color:#efefe7;border-left:2px solid #d2ff00;box-shadow:-30px 0 60px rgba(0,0,0,.45);font:400 16px/1.45 Archivo,Arial,sans-serif;transition:translate .5s cubic-bezier(.16,1,.3,1)}
.ed.min{translate:calc(100% - 60px) 0}
.ed.min .ed-tabs,.ed.min .ed-body,.ed.min .ed-h>*:not(#ed-min){visibility:hidden}
.ed-h{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid rgba(239,239,231,.14)}
.ed-h strong{margin-right:auto;font-weight:900;font-stretch:70%;font-size:22px;text-transform:uppercase}
.ed-st{order:9;flex-basis:100%;min-height:1.3em;font-size:14px;font-weight:600;color:#a3a993}
.ed-st.ok{color:#d2ff00}.ed-st.err{color:#ffb4a2}
.ed-b{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:8px 16px;border:2px solid currentColor;border-radius:999px;background:none;color:inherit;font:700 15px/1 Archivo,Arial,sans-serif;cursor:pointer}
.ed-b:disabled{opacity:.5;cursor:default}
.ed-lime{background:#d2ff00;border-color:#d2ff00;color:#14160f}
#ed-min{order:-1;width:44px;padding:0}
.ed-langs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:10px 14px 0}
.ed-langs span{margin-right:4px;font-size:14px;font-weight:600;color:#a3a993}
.ed-langs button{min-width:44px;min-height:36px;padding:4px 10px;border:1px solid rgba(239,239,231,.22);border-radius:8px;background:none;color:inherit;font:700 13px Archivo,Arial,sans-serif;cursor:pointer}
.ed-langs button[aria-pressed=true]{background:#d2ff00;border-color:#d2ff00;color:#14160f}
.ed-lt{margin-left:4px;padding:1px 6px;border-radius:4px;background:rgba(210,255,0,.16);color:#d2ff00;font:700 11px/1.4 Archivo,Arial,sans-serif;font-style:normal}
.ed-tabs{display:flex;gap:6px;overflow-x:auto;padding:10px 14px;border-bottom:1px solid rgba(239,239,231,.14);scrollbar-width:thin}
.ed-tabs button{flex:none;min-height:40px;padding:6px 14px;border:1px solid rgba(239,239,231,.22);border-radius:999px;background:none;color:inherit;font:600 14px Archivo,Arial,sans-serif;cursor:pointer}
.ed-tabs button[aria-selected=true]{background:#efefe7;border-color:#efefe7;color:#14160f}
.ed-body{flex:1;overflow-y:auto;overscroll-behavior:contain;display:grid;gap:14px;align-content:start;padding:16px 14px 48px}
.ed-f{display:grid;gap:6px;font-size:14px;font-weight:600;color:#d6d8cc}
.ed-f input,.ed-f textarea,.ed-f select{width:100%;min-height:46px;padding:10px 12px;border:1px solid rgba(239,239,231,.24);border-radius:10px;background:#14160f;color:#efefe7;font:400 16px/1.45 Archivo,Arial,sans-serif}
.ed-f textarea{resize:vertical}
.ed-f small{font-weight:400;color:#a3a993}
.ed-f a{color:#d2ff00}
.ed input:focus,.ed textarea:focus,.ed select:focus,.ed-box input:focus{outline:none;border-color:#d2ff00;box-shadow:0 0 0 3px rgba(210,255,0,.22)}
.ed :focus-visible,.ed-box :focus-visible{outline:3px solid #d2ff00;outline-offset:2px}
.ed-sec{margin:8px 0 0;font:900 22px/1 Archivo,Arial,sans-serif;font-stretch:70%;text-transform:uppercase;color:#d2ff00}
.ed-note{margin:0;font-size:14px;color:#a3a993}
.ed-item{border:1px solid rgba(239,239,231,.16);border-radius:14px;background:#23271c}
.ed-item>summary{padding:12px 14px;cursor:pointer;font-weight:700}
.ed-ib{display:grid;gap:12px;padding:2px 14px 14px}
.ed-tools{display:flex;flex-wrap:wrap;gap:8px}
.ed-tools .ed-b{min-height:40px;padding:6px 12px;font-size:14px}
.ed-del{color:#ffb4a2}
.ed-add{min-height:50px;border:2px dashed rgba(239,239,231,.4);border-radius:14px;background:none;color:#efefe7;font:700 15px Archivo,Arial,sans-serif;cursor:pointer}
.ed-add:hover{border-color:#d2ff00;color:#d2ff00}
.ed-imgs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ed-img{display:grid;gap:6px;padding:8px;border:2px solid rgba(239,239,231,.14);border-radius:12px}
.ed-img.cv{border-color:#d2ff00}
.ed-img img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;background:#333}
.ed-chk{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;align-items:center;font-size:15px;font-weight:600;cursor:pointer}
.ed-chk input{width:22px;height:22px;accent-color:#d2ff00}
.ed-chk small{grid-column:2;font-weight:400;color:#a3a993}
.ed-img textarea{width:100%;padding:8px 10px;border:1px solid rgba(239,239,231,.24);border-radius:8px;background:#14160f;color:#efefe7;font:400 15px/1.4 Archivo,Arial,sans-serif;resize:vertical}
.ed-img input{width:100%;min-height:40px;padding:6px 10px;border:1px solid rgba(239,239,231,.24);border-radius:8px;background:#14160f;color:#efefe7;font:400 15px Archivo,Arial,sans-serif}
.ed-img .ed-tools .ed-b{min-height:36px;padding:4px 10px;font-size:13px}
.ed-thumb{width:120px;aspect-ratio:4/5;object-fit:cover;border-radius:10px}
.ed-dlg{position:fixed;inset:0;z-index:210;display:grid;place-items:center;padding:16px;background:rgba(10,11,7,.8)}
.ed-box{width:min(460px,100%);max-height:calc(100vh - 32px);overflow:auto;display:grid;gap:14px;padding:26px;background:#23271c;color:#efefe7;border:1px solid rgba(239,239,231,.16);border-radius:20px;font:400 16px/1.5 Archivo,Arial,sans-serif}
.ed-box h2{margin:0;font:900 44px/.9 Archivo,Arial,sans-serif;font-stretch:62%;text-transform:uppercase}
.ed-box p{margin:0;color:#d6d8cc}
.ed-box .ed-f input{width:100%;min-height:48px;padding:10px 12px;border:1px solid rgba(239,239,231,.24);border-radius:10px;background:#14160f;color:#efefe7;font:400 16px Archivo,Arial,sans-serif}
.ed-acts{display:flex;flex-wrap:wrap;gap:10px}
.ed-link{justify-self:start;min-height:40px;padding:0;border:0;background:none;color:#a3a993;font:600 14px Archivo,Arial,sans-serif;text-decoration:underline;cursor:pointer}
.ed-msg{min-height:1.3em;font-size:14px;font-weight:600;color:#ffb4a2}
.ed-msg.ok{color:#d2ff00}
@media(min-width:1100px){.edit body{padding-right:460px}.edit.ed-mini body{padding-right:0}}
`;
document.head.append(style);

/* ---------- Hilfsfunktionen ---------- */
const b64e = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s); };
const b64d = str => Uint8Array.from(atob(String(str).replace(/\s/g, '')), c => c.charCodeAt(0));
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
let uid = 0;
const nid = p => 'ed-' + p + '-' + (++uid);

const kdf = async (pw, salt, iter) => {
  const base = await crypto.subtle.importKey('raw', te.encode(pw), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
};

async function gh(method, path, body) {
  let r;
  try {
    r = await fetch('https://api.github.com' + path, {
      method,
      headers: Object.assign({ Authorization: 'Bearer ' + ED.token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }, body ? { 'Content-Type': 'application/json' } : {}),
      body: body ? JSON.stringify(body) : undefined
    });
  } catch (e) {
    throw new Error('GitHub ist nicht erreichbar. Der Bearbeiten-Modus funktioniert nur auf deiner veröffentlichten Website, nicht in einer Vorschau.');
  }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const m = r.status === 401 ? 'Der GitHub-Token ist ungültig oder abgelaufen. Richte den Bearbeiten-Modus neu ein.'
      : (r.status === 403 || r.status === 404) ? 'Kein Zugriff auf das Repository. Prüfe den Namen und ob der Token „Contents: Read and write“ darf.'
      : r.status === 409 || r.status === 422 ? 'GitHub hat das Speichern abgelehnt (' + (j.message || r.status) + '). Bitte nochmal versuchen.'
      : (j.message || 'Fehler ' + r.status);
    const err = new Error(m); err.status = r.status; throw err;
  }
  return j;
}

/* Mehrere Dateien als ein Commit speichern */
async function commitFiles(files, message) {
  const R = ED.repo, B = encodeURIComponent(ED.branch);
  const ref = await gh('GET', '/repos/' + R + '/git/ref/heads/' + B);
  const head = ref.object.sha;
  const commit = await gh('GET', '/repos/' + R + '/git/commits/' + head);
  const tree = [];
  for (const f of files) {
    const content = typeof f.make === 'function' ? await f.make(head) : f.b64;
    const blob = await gh('POST', '/repos/' + R + '/git/blobs', { content, encoding: 'base64' });
    tree.push({ path: f.path, mode: '100644', type: 'blob', sha: blob.sha });
  }
  const nt = await gh('POST', '/repos/' + R + '/git/trees', { base_tree: commit.tree.sha, tree });
  const nc = await gh('POST', '/repos/' + R + '/git/commits', { message, tree: nt.sha, parents: [head] });
  await gh('PATCH', '/repos/' + R + '/git/refs/heads/' + B, { sha: nc.sha });
}

/* Foto verkleinern, als JPEG neu speichern (entfernt dabei Standortdaten) */
async function prepImage(file, max) {
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch (e) {
    bmp = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); })
      .catch(() => { throw new Error('„' + file.name + '“ kann der Browser nicht lesen. Bitte als JPG oder PNG speichern.'); });
  }
  const w0 = bmp.width || bmp.naturalWidth, h0 = bmp.height || bmp.naturalHeight;
  const sc = Math.min(1, max / Math.max(w0, h0));
  const w = Math.round(w0 * sc), h = Math.round(h0 * sc);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').drawImage(bmp, 0, 0, w, h);
  const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.84));
  const b64 = b64e(new Uint8Array(await blob.arrayBuffer()));
  return { b64, url: URL.createObjectURL(blob), w, h };
}

/* ---------- Anmeldung und Einrichtung ---------- */
const dlg = el('div', 'ed-dlg'); dlg.hidden = true;
dlg.innerHTML = `
<form class="ed-box" id="ed-login" novalidate>
  <h2>Bearbeiten</h2>
  <p>Gib dein Passwort ein, um Texte zu ändern, Fotos hochzuladen und neue Einträge hinzuzufügen.</p>
  <label class="ed-f">Passwort<input id="ed-pw" type="password" autocomplete="current-password"></label>
  <p class="ed-msg" id="ed-lmsg" role="status"></p>
  <div class="ed-acts"><button class="ed-b ed-lime" type="submit">Anmelden</button><button class="ed-b" type="button" data-cancel>Abbrechen</button></div>
  <button class="ed-link" type="button" id="ed-tosetup">Neu einrichten</button>
</form>
<form class="ed-box" id="ed-setup" novalidate hidden>
  <h2>Einrichten</h2>
  <p>Einmalig: Verbinde die Website mit deinem GitHub-Repository. Wie du den Token bekommst, steht in der README.</p>
  <label class="ed-f">Repository<input id="ed-repo" placeholder="benutzername/benutzername.github.io" autocomplete="off" spellcheck="false"></label>
  <label class="ed-f">GitHub-Token<input id="ed-tok" type="password" autocomplete="off" spellcheck="false"></label>
  <label class="ed-f">Neues Passwort<input id="ed-pw1" type="password" autocomplete="new-password"><small>Mindestens 12 Zeichen. Damit meldest du dich ab jetzt an.</small></label>
  <label class="ed-f">Passwort wiederholen<input id="ed-pw2" type="password" autocomplete="new-password"></label>
  <p class="ed-msg" id="ed-smsg" role="status"></p>
  <div class="ed-acts"><button class="ed-b ed-lime" type="submit">Einrichten und anmelden</button><button class="ed-b" type="button" data-cancel>Abbrechen</button></div>
</form>`;
document.body.append(dlg);
const fLogin = $('#ed-login'), fSetup = $('#ed-setup');

const showDlg = which => {
  dlg.hidden = false;
  fLogin.hidden = which !== 'login'; fSetup.hidden = which !== 'setup';
  const f = which === 'login' ? $('#ed-pw') : ($('#ed-repo').value ? $('#ed-tok') : $('#ed-repo'));
  setTimeout(() => f.focus(), 30);
};
const leave = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; } };
dlg.querySelectorAll('[data-cancel]').forEach(b => b.addEventListener('click', () => { dlg.hidden = true; if (!ED.token) leave(); }));
$('#ed-tosetup').addEventListener('click', () => { prefillRepo(); showDlg('setup'); });
dlg.addEventListener('keydown', e => { if (e.key === 'Escape') { dlg.hidden = true; if (!ED.token) leave(); } });

function prefillRepo() {
  if ($('#ed-repo').value) return;
  if (ED.cfg && ED.cfg.repo) { $('#ed-repo').value = ED.cfg.repo; return; }
  const h = location.hostname;
  if (h.endsWith('.github.io')) $('#ed-repo').value = h.split('.')[0] + '/' + h;
}

fLogin.addEventListener('submit', async e => {
  e.preventDefault();
  const m = $('#ed-lmsg'), pw = $('#ed-pw').value;
  if (!pw) { m.textContent = 'Bitte gib dein Passwort ein.'; return; }
  m.textContent = 'Prüfe …';
  try {
    const c = ED.cfg;
    const key = await kdf(pw, b64d(c.salt), c.iter);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(c.iv) }, key, b64d(c.ct));
    ED.token = td.decode(pt); ED.repo = c.repo; ED.branch = c.branch || 'main';
    $('#ed-pw').value = ''; m.textContent = ''; dlg.hidden = true;
    startPanel();
  } catch (err) { m.textContent = 'Das Passwort stimmt nicht.'; }
});

fSetup.addEventListener('submit', async e => {
  e.preventDefault();
  const m = $('#ed-smsg');
  const repo = $('#ed-repo').value.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '').replace(/\/+$/, '');
  const tok = $('#ed-tok').value.trim(), pw = $('#ed-pw1').value, pw2 = $('#ed-pw2').value;
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) { m.textContent = 'Bitte das Repository als benutzername/repository angeben.'; return; }
  if (!tok) { m.textContent = 'Bitte den GitHub-Token einfügen.'; return; }
  if (pw.length < 12) { m.textContent = 'Das Passwort braucht mindestens 12 Zeichen.'; return; }
  if (pw !== pw2) { m.textContent = 'Die beiden Passwörter sind nicht gleich.'; return; }
  m.textContent = 'Verbinde mit GitHub …';
  try {
    ED.token = tok; ED.repo = repo;
    const info = await gh('GET', '/repos/' + repo);
    ED.branch = info.default_branch || 'main';
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = 600000;
    const key = await kdf(pw, salt, iter);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(tok)));
    const cfg = { v: 1, repo, branch: ED.branch, iter, salt: b64e(salt), iv: b64e(iv), ct: b64e(ct) };
    await commitFiles([{ path: 'admin.json', b64: b64e(te.encode(JSON.stringify(cfg, null, 2) + '\n')) }], 'Bearbeiten-Modus eingerichtet');
    ED.cfg = cfg;
    fSetup.reset(); m.textContent = ''; dlg.hidden = true;
    startPanel();
    status('Eingerichtet. Ab jetzt reicht dein Passwort.', 'ok');
  } catch (err) { ED.token = null; m.textContent = err.message; }
});

async function open() {
  if (ED.token) { startPanel(); return; }
  if (!window.crypto || !crypto.subtle) {
    showDlg('login');
    $('#ed-lmsg').textContent = 'Bearbeiten geht nur über eine sichere Verbindung (https), also auf deiner veröffentlichten Website.';
    return;
  }
  let cfg = null;
  try { const r = await fetch('admin.json', { cache: 'no-store' }); if (r.ok) cfg = await r.json(); } catch (e) {}
  ED.cfg = cfg && cfg.ct ? cfg : null;
  if (ED.cfg) showDlg('login'); else { prefillRepo(); showDlg('setup'); }
}

/* ---------- Panel ---------- */
const TABS = [['start', 'Start'], ['about', 'Über mich'], ['career', 'Werdegang'], ['projects', 'Projekte'], ['skills', 'Skills'], ['hobbies', 'Hobbys'], ['contact', 'Kontakt']];
const LNAME = { de: 'Deutsch', en: 'Englisch', nl: 'Niederländisch', it: 'Italienisch', fr: 'Französisch', es: 'Spanisch' };
let EL = S.lang;
const panel = el('aside', 'ed'); panel.setAttribute('aria-label', 'Bearbeiten'); panel.hidden = true;
panel.innerHTML = '<div class="ed-h"><button class="ed-b" type="button" id="ed-min" aria-label="Panel einklappen" aria-expanded="true">⇥</button><strong>Bearbeiten</strong>' +
  '<button class="ed-b ed-lime" type="button" id="ed-save">Speichern</button><button class="ed-b" type="button" id="ed-quit">Beenden</button><p class="ed-st" id="ed-st" role="status"></p></div>' +
  '<div class="ed-langs" role="group" aria-label="Sprache der Texte"><span>Texte in:</span>' + S.LANGS.map(l => '<button type="button" data-el="' + l + '" title="' + LNAME[l] + '">' + l.toUpperCase() + '</button>').join('') + '</div>' +
  '<div class="ed-tabs" role="tablist">' + TABS.map(([k, l]) => '<button type="button" role="tab" id="ed-tab-' + k + '" data-tab="' + k + '" aria-selected="false">' + l + '</button>').join('') + '</div>' +
  '<div class="ed-body" id="ed-body" role="tabpanel"></div>';
document.body.append(panel);
const body = $('#ed-body');
const status = (t, cls) => { const s = $('#ed-st'); s.textContent = t || ''; s.className = 'ed-st' + (cls ? ' ' + cls : ''); };
const markLangs = () => panel.querySelectorAll('[data-el]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.el === EL)));

panel.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { ED.tab = b.dataset.tab; renderTab(); }));
panel.querySelectorAll('[data-el]').forEach(b => b.addEventListener('click', () => { EL = b.dataset.el; S.setLang(EL, false); markLangs(); renderTab(); }));
$('#ed-min').addEventListener('click', () => {
  const m = panel.classList.toggle('min'); root.classList.toggle('ed-mini', m);
  $('#ed-min').textContent = m ? '⇤' : '⇥'; $('#ed-min').setAttribute('aria-expanded', String(!m));
  $('#ed-min').setAttribute('aria-label', m ? 'Panel ausklappen' : 'Panel einklappen');
  dispatchEvent(new Event('resize'));
});
let quitArmed = false;
$('#ed-quit').addEventListener('click', () => {
  if (ED.dirty && !quitArmed) { quitArmed = true; status('Du hast ungespeicherte Änderungen. Zum Verwerfen nochmal auf „Beenden“ klicken.', 'err'); return; }
  ED.dirty = false; leave(); location.reload();
});
$('#ed-save').addEventListener('click', save);
addEventListener('beforeunload', e => { if (ED.dirty) { e.preventDefault(); e.returnValue = ''; } });

function startPanel() {
  root.classList.add('edit');
  panel.hidden = false;
  EL = S.lang; markLangs();
  S.render(); renderTab();
  dispatchEvent(new Event('resize'));
}

/* Änderungen übernehmen und Vorschau aktualisieren */
let rt = 0;
function changed(structure) {
  ED.dirty = true; quitArmed = false;
  status('Ungespeicherte Änderungen');
  if (structure) { S.render(); renderTab(); return; }
  clearTimeout(rt); rt = setTimeout(() => S.render(), 180);
}

/* ---------- Bausteine für Formulare ---------- */
const isTr = v => v && typeof v === 'object' && !Array.isArray(v);
/* Wert in genau dieser Sprache (ohne Ersatz aus Deutsch) */
const exact = (v, l) => isTr(v) ? v[l] : (l === 'de' ? v : undefined);

/* o.tr: Text je Sprache; o.list: Liste mit Komma; o.area: mehrzeilig; o.options: Auswahl */
function field(label, obj, key, o = {}) {
  const w = el('label', 'ed-f');
  const cap = el('span', null, label);
  if (o.tr) { const tag = el('em', 'ed-lt', EL.toUpperCase()); cap.append(' ', tag); }
  w.append(cap);
  let inp;
  if (o.options) {
    inp = el('select');
    for (const [v, l] of o.options) { const op = el('option', null, l); op.value = v; inp.append(op); }
    inp.value = obj[key] ?? '';
  } else {
    inp = el(o.area ? 'textarea' : 'input');
    if (o.area) inp.rows = o.rows || 4;
    let v = o.tr ? exact(obj[key], EL) : obj[key];
    inp.value = o.list ? (v || []).join(', ') : (v ?? '');
    if (o.tr && EL !== 'de') {
      const de = exact(obj[key], 'de');
      const deTxt = o.list ? (de || []).join(', ') : (de || '');
      if (deTxt) inp.placeholder = 'Deutsch: ' + deTxt;
    } else if (o.ph) inp.placeholder = o.ph;
  }
  inp.id = nid(key);
  inp.addEventListener(o.options ? 'change' : 'input', () => {
    const val = o.list ? inp.value.split(',').map(s => s.trim()).filter(Boolean) : inp.value;
    if (o.tr) {
      if (!isTr(obj[key])) obj[key] = (obj[key] != null && obj[key] !== '') ? { de: obj[key] } : {};
      obj[key][EL] = val;
    } else obj[key] = val;
    if (o.onInput) o.onInput(inp.value);
    changed(o.structure);
  });
  w.append(inp);
  if (o.hint) { const h = el('small'); h.innerHTML = o.hint; w.append(h); }
  return w;
}
const sec = t => el('h3', 'ed-sec', t);
const note = t => el('p', 'ed-note', t);
const btn = (t, fn, cls) => { const b = el('button', 'ed-b' + (cls ? ' ' + cls : ''), t); b.type = 'button'; b.addEventListener('click', fn); return b; };
function delBtn(fn) {
  let armed = false;
  const b = btn('Löschen', () => { if (!armed) { armed = true; b.textContent = 'Wirklich löschen?'; setTimeout(() => { armed = false; b.textContent = 'Löschen'; }, 3000); return; } fn(); }, 'ed-del');
  return b;
}
const lab = v => String(S.tv(v, EL) || '').replace(/­/g, '');

/* Liste mit Hinzufügen, Verschieben und Löschen */
function list(arr, o) {
  const wrap = el('div'); wrap.style.cssText = 'display:grid;gap:10px';
  const add = el('button', 'ed-add', '+ ' + o.add); add.type = 'button';
  add.addEventListener('click', () => { const it = o.make(); it._open = true; o.atStart ? arr.unshift(it) : arr.push(it); changed(true); });
  if (o.atStart) wrap.append(add);
  arr.forEach((it, i) => {
    const d = el('details', 'ed-item'); if (it._open) d.open = true;
    d.addEventListener('toggle', () => { it._open = d.open; });
    const s = el('summary', null, o.label(it) || '(noch ohne Titel)');
    const ib = el('div', 'ed-ib');
    o.fields(it, ib, () => { s.textContent = o.label(it) || '(noch ohne Titel)'; });
    const tools = el('div', 'ed-tools');
    if (i > 0) tools.append(btn('↑ Nach oben', () => { arr.splice(i - 1, 0, arr.splice(i, 1)[0]); changed(true); }));
    if (i < arr.length - 1) tools.append(btn('↓ Nach unten', () => { arr.splice(i + 1, 0, arr.splice(i, 1)[0]); changed(true); }));
    if (o.extra) o.extra(it, tools);
    tools.append(delBtn(() => { arr.splice(i, 1); changed(true); }));
    ib.append(tools);
    d.append(s, ib);
    wrap.append(d);
  });
  if (!o.atStart) wrap.append(add);
  return wrap;
}

/* Datei-Auswahl für Fotos */
function upload(label, multiple, onFiles) {
  const inp = el('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = multiple; inp.hidden = true;
  const b = btn(label, () => inp.click());
  inp.addEventListener('change', async () => {
    const files = [...inp.files]; inp.value = '';
    if (!files.length) return;
    b.disabled = true; status('Bereite Fotos vor …');
    try { await onFiles(files); status('Fotos hinzugefügt. Zum Veröffentlichen auf „Speichern“ klicken.'); }
    catch (e) { status(e.message, 'err'); }
    b.disabled = false;
  });
  const w = el('div', 'ed-tools'); w.append(b, inp);
  return w;
}
const stamp = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const uniqueId = (base, self) => { let id = S.slug(base), n = 2; while ((D.projects || []).some(p => p !== self && p.id === id)) id = S.slug(base) + '-' + n++; return id; };

/* Fotoliste mit Bildunterschrift (je Sprache), Reihenfolge und Löschen */
function photos(owner, prefix, o = {}) {
  owner.images = owner.images || [];
  const wrap = el('div'); wrap.style.cssText = 'display:grid;gap:10px';
  const grid = el('div', 'ed-imgs');
  owner.images.forEach((im, k) => {
    const isCover = o.cover && S.coverOf(owner) === im.src;
    const c = el('div', 'ed-img' + (isCover || (!o.cover && k === 0) ? ' cv' : ''));
    const img = el('img'); img.src = S.src(im.src); img.alt = lab(im.caption) || 'Foto ' + (k + 1);
    const capName = o.area ? 'Text zum Bild' : 'Bildunterschrift';
    const cap = el(o.area ? 'textarea' : 'input'); if (o.area) cap.rows = 4;
    cap.placeholder = EL === 'de' ? capName : (capName + ' ' + EL.toUpperCase() + (exact(im.caption, 'de') ? ' (Deutsch: ' + exact(im.caption, 'de') + ')' : ''));
    cap.value = exact(im.caption, EL) || ''; cap.id = nid('cap');
    cap.setAttribute('aria-label', capName + ' ' + (k + 1));
    cap.addEventListener('input', () => { if (!isTr(im.caption)) im.caption = im.caption ? { de: im.caption } : {}; im.caption[EL] = cap.value; changed(); });
    const tl = el('div', 'ed-tools');
    if (k > 0) tl.append(btn('←', () => { owner.images.splice(k - 1, 0, owner.images.splice(k, 1)[0]); changed(true); }));
    if (o.cover && !isCover) tl.append(btn('Titelbild', () => { owner.cover = im.src; changed(true); }));
    tl.append(delBtn(() => { owner.images.splice(k, 1); if (o.cover && owner.cover === im.src) owner.cover = owner.images[0] ? owner.images[0].src : 'vis:generic'; changed(true); }));
    c.append(img, cap, tl); grid.append(c);
  });
  wrap.append(grid, upload('Fotos hinzufügen', true, async files => {
    for (const f of files) {
      const r = await prepImage(f, 1800);
      const path = 'bilder/' + prefix() + '-' + stamp() + '.jpg';
      ED.pending[path] = r.b64; S.blobs[path] = r.url;
      const first = !owner.images.length;
      owner.images.push({ src: path, caption: {}, w: r.w, h: r.h });
      if (o.cover && first && (!owner.cover || owner.cover.startsWith('vis:'))) owner.cover = path;
    }
    changed(true);
  }));
  return wrap;
}

/* Ergebnisbild eines Projekts */
function resultEd(p) {
  const w = el('div'); w.style.cssText = 'display:grid;gap:10px';
  const r = p.result && p.result.src ? p.result : null;
  if (r) {
    const c = el('div', 'ed-img'); c.style.maxWidth = '280px';
    const img = el('img'); img.src = S.src(r.src); img.alt = 'Ergebnisbild';
    const cap = el('input'); cap.id = nid('rcap'); cap.setAttribute('aria-label', 'Bildunterschrift Ergebnisbild');
    cap.placeholder = 'Bildunterschrift' + (EL !== 'de' ? ' ' + EL.toUpperCase() + (exact(r.caption, 'de') ? ' (Deutsch: ' + exact(r.caption, 'de') + ')' : '') : '');
    cap.value = exact(r.caption, EL) || '';
    cap.addEventListener('input', () => { if (!isTr(r.caption)) r.caption = r.caption ? { de: r.caption } : {}; r.caption[EL] = cap.value; changed(); });
    const tl = el('div', 'ed-tools');
    tl.append(delBtn(() => { if (p.cover === r.src) p.cover = ''; delete p.result; changed(true); }));
    c.append(img, cap, tl); w.append(c);
  }
  w.append(upload(r ? 'Ergebnisbild ersetzen' : 'Ergebnisbild hochladen', false, async files => {
    const x = await prepImage(files[0], 2000);
    const path = 'bilder/' + p.id + '-ergebnis-' + stamp() + '.jpg';
    ED.pending[path] = x.b64; S.blobs[path] = x.url;
    if (r && p.cover === r.src) p.cover = path;
    p.result = { src: path, caption: (r && r.caption) || {}, w: x.w, h: x.h };
    if (!p.cover || p.cover.startsWith('vis:')) p.cover = path;
    changed(true);
  }));
  return w;
}
function check(label, obj, key, hint) {
  const w = el('label', 'ed-chk');
  const inp = el('input'); inp.type = 'checkbox'; inp.checked = !!obj[key]; inp.id = nid(key);
  inp.addEventListener('change', () => { obj[key] = inp.checked; changed(true); });
  w.append(inp, el('span', null, label));
  if (hint) w.append(el('small', null, hint));
  return w;
}

/* ---------- Reiter ---------- */
function renderTab() {
  D = S.data;
  panel.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === ED.tab)));
  body.setAttribute('aria-labelledby', 'ed-tab-' + ED.tab);
  body.replaceChildren();
  const add = (...n) => body.append(...n);
  const t = ED.tab;
  if (EL !== 'de') add(note('Du bearbeitest gerade die ' + LNAME[EL] + 'e Fassung. Leere Felder zeigen auf der Seite den deutschen Text; er steht grau im Feld.'));

  if (t === 'start') {
    D.hero = D.hero || {}; D.next = D.next || {}; D.teaser = D.teaser || {};
    add(sec('Startbereich'),
      field('Beruf', D.hero, 'role', { tr: true }),
      field('Einleitung', D.hero, 'intro', { tr: true, area: true }),
      field('Status-Hinweis', D.hero, 'status', { tr: true, hint: 'Zum Beispiel „Offen für Praktika“ oder später „Offen für eine Festanstellung“.' }),
      field('Laufband-Wörter', D, 'marquee', { tr: true, list: true, hint: 'Mit Komma trennen.' }),
      sec('Kacheln auf der Startseite'),
      field('Text zur Kachel „Werdegang“', D.teaser, 'career', { tr: true, area: true, rows: 2 }),
      field('Text zur Kachel „Projekte“', D.teaser, 'projects', { tr: true, area: true, rows: 2 }),
      sec('„Als Nächstes“ auf der Werdegang-Seite'),
      field('Überschrift', D.next, 'title', { tr: true }),
      field('Text', D.next, 'text', { tr: true, area: true }));
  }

  if (t === 'about') {
    const a = D.about = D.about || {}; a.facts = a.facts || [];
    const th = el('img', 'ed-thumb'); th.src = S.src(a.photo || 'foto.jpg'); th.alt = 'Aktuelles Porträt';
    add(sec('Über mich'),
      field('Großer Text', a, 'lead', { tr: true, area: true, rows: 5 }),
      field('Weiterer Text', a, 'text', { tr: true, area: true, rows: 5 }),
      sec('Porträtfoto'), th,
      upload('Foto ersetzen', false, async files => {
        const r = await prepImage(files[0], 1200);
        const path = 'bilder/portrait-' + stamp() + '.jpg';
        ED.pending[path] = r.b64; S.blobs[path] = r.url; a.photo = path; changed(true);
      }),
      sec('Fakten'),
      list(a.facts, {
        add: 'Fakt hinzufügen', make: () => ({ label: {}, value: {}, note: {} }), label: f => lab(f.label),
        fields: (f, ib, upd) => ib.append(field('Bezeichnung', f, 'label', { tr: true, onInput: upd }), field('Wert', f, 'value', { tr: true }), field('Zusatz', f, 'note', { tr: true }))
      }));
  }

  if (t === 'career') {
    D.career = D.career || [];
    add(sec('Werdegang'), note('Neue Stationen kommen oben dazu. Fotos erscheinen auf der Werdegang-Seite neben der Station; ohne Foto zeigt die Seite eine Kachel mit der Jahreszahl.'),
      list(D.career, {
        add: 'Station hinzufügen', atStart: true,
        make: () => ({ when: {}, title: {}, org: {}, kind: {}, text: {}, images: [] }),
        label: r => [lab(r.when), lab(r.title)].filter(Boolean).join(' · '),
        fields: (r, ib, upd) => ib.append(
          field('Zeitraum', r, 'when', { tr: true, ph: 'z. B. Seit März 2027', onInput: upd }),
          field('Titel', r, 'title', { tr: true, onInput: upd }),
          field('Firma oder Schule, Ort', r, 'org', { tr: true }),
          field('Art', r, 'kind', { tr: true, ph: 'z. B. Praktikum, Ausbildung, Schule' }),
          field('Beschreibung', r, 'text', { tr: true, area: true }),
          sec('Fotos'), note('Das erste Foto ist das große, bis zu zwei weitere laufen daneben mit.'),
          photos(r, () => 'werdegang'))
      }));
  }

  if (t === 'projects') {
    D.projects = D.projects || [];
    add(sec('Projekte'), note('Jedes Projekt erscheint als Karte im Fächer und bekommt eine eigene Seite. Fotos im Hochformat wirken auf den Karten am besten. Fotos werden automatisch verkleinert; Standortdaten werden dabei entfernt.'),
      list(D.projects, {
        add: 'Projekt hinzufügen',
        make: () => { const p = { id: '', title: {}, context: {}, year: String(new Date().getFullYear()), summary: {}, body: {}, tags: {}, cover: 'vis:generic', images: [], docs: false, _new: true }; p.id = uniqueId('neues-projekt', p); return p; },
        label: p => [lab(p.title), p.year].filter(Boolean).join(' · '),
        extra: (p, tools) => tools.prepend(btn('Projektseite ansehen', () => S.openDetail(p.id))),
        fields: (p, ib, upd) => {
          const link = note('Link: ' + location.origin + location.pathname + '#projekt-' + p.id);
          ib.append(
            field('Titel', p, 'title', { tr: true, onInput: v => { if (p._new && EL === 'de') { p.id = uniqueId(v || 'neues-projekt', p); link.textContent = 'Link: ' + location.origin + location.pathname + '#projekt-' + p.id; } upd(); } }),
            link,
            field('Kontext', p, 'context', { tr: true, ph: 'z. B. Ausbildung · Berufsbildungswerk Südhessen' }),
            field('Jahr', p, 'year'),
            field('Kurzbeschreibung', p, 'summary', { tr: true, area: true, rows: 3, hint: 'Erscheint auf der Karte und oben auf der Projektseite.' }),
            field('Schlagworte', p, 'tags', { tr: true, list: true, hint: 'Mit Komma trennen.' }),
            sec('Bilderstrecke'),
            note('Diese Bilder laufen auf der Projektseite beim Scrollen von rechts nach links durch. Schreib zu jedem Bild ein paar Sätze: was man sieht oder was du gemacht hast. Die Reihenfolge änderst du mit ←.'),
            photos(p, () => p.id, { cover: true, area: true }),
            sec('Ergebnis'),
            field('Text zum Ergebnis', p, 'body', { tr: true, area: true, rows: 8, hint: 'Steht unter der Bilderstrecke als größerer Text. Absätze mit einer Leerzeile trennen.' }),
            resultEd(p),
            field('Titelbild für die Karte', p, 'cover', { structure: true, options: [
              ...(p.images || []).map((im, k) => [im.src, 'Bild ' + (k + 1) + (lab(im.caption) ? ': ' + lab(im.caption).slice(0, 40) : '')]),
              ...(p.result && p.result.src ? [[p.result.src, 'Ergebnisbild']] : []),
              ['vis:zeit', 'Grafik: Zeiterfassung'], ['vis:tele', 'Grafik: Telemetrie'], ['vis:rollout', 'Grafik: Rollout'], ['vis:generic', 'Grafik: Allgemein']] }),
            sec('Dokumentation'),
            check('„Dokumentation anfragen“ auf der Projektseite anbieten', p, 'docs', 'Besucher können deine Dokumentation dann über das Kontaktformular anfragen. Die Datei selbst wird nicht veröffentlicht.'));
        }
      }));
  }

  if (t === 'skills') {
    D.skills = D.skills || [];
    add(sec('Skills'), note('Skills sind in Gruppen sortiert, zum Beispiel „Technik“ und „Mit Menschen“.'),
      list(D.skills, {
        add: 'Gruppe hinzufügen', make: () => ({ title: {}, items: [] }), label: g => lab(g.title),
        fields: (g, ib, upd) => {
          g.items = g.items || [];
          ib.append(field('Name der Gruppe', g, 'title', { tr: true, onInput: upd }),
            list(g.items, {
              add: 'Skill hinzufügen', make: () => ({ name: {}, detail: {} }), label: s => lab(s.name),
              fields: (s, ib2, upd2) => ib2.append(field('Skill', s, 'name', { tr: true, onInput: upd2 }), field('Detail (optional)', s, 'detail', { tr: true, ph: 'z. B. fortgeschritten' }))
            }));
        }
      }));
  }

  if (t === 'hobbies') {
    D.hobbies = D.hobbies || [];
    const icons = [['tacho', 'Tacho'], ['stift', 'Stift'], ['controller', 'Controller'], ['kamera', 'Kamera'], ['buch', 'Buch'], ['musik', 'Musik'], ['ball', 'Ball'], ['stern', 'Stern']];
    add(sec('In meiner Freizeit'),
      list(D.hobbies, {
        add: 'Hobby hinzufügen', make: () => ({ title: {}, text: {}, icon: 'stern' }), label: h => lab(h.title),
        fields: (h, ib, upd) => ib.append(field('Titel', h, 'title', { tr: true, onInput: upd }), field('Text', h, 'text', { tr: true, area: true }), field('Symbol', h, 'icon', { options: icons }))
      }));
  }

  if (t === 'contact') {
    const c = D.contact = D.contact || {};
    add(sec('Kontakt'),
      field('Einleitung', c, 'lead', { tr: true, area: true, rows: 3 }),
      field('E-Mail-Adresse', c, 'email'),
      sec('Kontaktformular'),
      field('Web3Forms-Schlüssel', c, 'formKey', { hint: 'Kostenlos auf <a href="https://web3forms.com" target="_blank" rel="noopener">web3forms.com</a>: deine E-Mail-Adresse eingeben, den Schlüssel aus der Bestätigungsmail hier einfügen. Nachrichten aus dem Formular kommen dann an diese Adresse.' }));
  }
}

/* ---------- Speichern ---------- */
async function save() {
  if (!ED.token) { open(); return; }
  const sb = $('#ed-save'); sb.disabled = true; status('Speichere …');
  try {
    const json = JSON.stringify(S.data, (k, v) => k.startsWith('_') ? undefined : v, 1).replace(/</g, '\\u003c');
    const files = [{
      path: 'index.html',
      make: async head => {
        const f = await gh('GET', '/repos/' + ED.repo + '/contents/index.html?ref=' + head);
        const html = td.decode(b64d(f.content));
        const re = /(<script type="application\/json" id="inhalt">)[\s\S]*?(<\/script>)/;
        if (!re.test(html)) throw new Error('Der Inhaltsblock wurde in index.html nicht gefunden.');
        return b64e(te.encode(html.replace(re, (m, a, b) => a + '\n' + json + '\n' + b)));
      }
    }];
    for (const [path, b64] of Object.entries(ED.pending)) if (json.includes('"' + path + '"')) files.push({ path, b64 });
    await commitFiles(files, 'Inhalte über den Bearbeiten-Modus aktualisiert');
    ED.pending = {}; ED.dirty = false; quitArmed = false;
    for (const p of S.data.projects || []) delete p._new;
    status('Gespeichert. In 1 bis 2 Minuten ist alles online.', 'ok');
  } catch (e) { status(e.message, 'err'); }
  sb.disabled = false;
}

window.EDITOR = { open };
open();
})();
