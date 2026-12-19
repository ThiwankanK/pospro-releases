/* POS Pro — Windows desktop app (Electron)
   Two modes, chosen on first start (and changeable from the menu):
   • ONLINE  – opens https://pospro-lk.web.app : shop account, many tills, sync.
               Works offline after the first start; updates itself on every deploy.
   • OFFLINE – runs the copy of POS Pro built into this .exe, on this computer only.
               No internet, no Firebase, no limits. Data stays on this computer. */
const { app, BrowserWindow, shell, session, Menu, dialog, protocol, net, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const os = require('os');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ONLINE_URL = 'https://pospro-lk.web.app/';
const LOCAL_URL = 'pospro://app/index.html';
const ONLINE_ORIGINS = [new URL(ONLINE_URL).origin, 'https://pospro-lk.firebaseapp.com'];
const LOCAL_ORIGIN = 'pospro://app';
const WEB_DIR = path.join(__dirname, 'web');            // bundled copy of the POS (public folder)

// the offline copy needs a real, secure origin so passwords (crypto) and the database (IndexedDB) work
protocol.registerSchemesAsPrivileged([{ scheme: 'pospro', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }]);

const cfgFile = () => path.join(app.getPath('userData'), 'pospro-mode.json');
const readMode = () => { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')).mode || null; } catch { return null; } };
const writeMode = m => { try { fs.writeFileSync(cfgFile(), JSON.stringify({ mode: m, at: new Date().toISOString() })); } catch (e) { console.error(e); } };

let win = null, mode = null;

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  if (process.platform === 'win32') app.setAppUserModelId('lk.pospro.desktop');   // Windows shows cheque reminders as notifications
  app.whenReady().then(start);
}

function serveLocal() {
  protocol.handle('pospro', req => {
    const u = new URL(req.url);
    let rel = decodeURIComponent(u.pathname).replace(/^\/+/, '') || 'index.html';
    if (rel === 'firebase-config.js') return new Response('window.FIREBASE_CONFIG = null; /* offline edition */', { headers: { 'content-type': 'application/javascript' } });
    const file = path.normalize(path.join(WEB_DIR, rel));
    if (!file.startsWith(WEB_DIR) || !fs.existsSync(file)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
}

function allowedOrigin(o) { return o === LOCAL_ORIGIN || ONLINE_ORIGINS.includes(o); }

/* After an update: make sure the desktop shortcut is there and points to this POS Pro.exe
   (a shortcut that lost its target shows Windows' "Problem with shortcut — delete it?"). */
function fixShortcut() {
  if (process.platform !== 'win32' || !app.isPackaged) return;
  try {
    const mark = path.join(app.getPath('userData'), 'shortcut-version.txt'), v = app.getVersion();
    let last = ''; try { last = fs.readFileSync(mark, 'utf8').trim(); } catch { }
    if (last === v) return;                                   // only once after each install / update
    const exe = process.execPath, same = t => !!t && fs.existsSync(t) && path.resolve(t).toLowerCase() === path.resolve(exe).toLowerCase();
    const pub = path.join(process.env.PUBLIC || 'C:\\Users\\Public', 'Desktop', 'POS Pro.lnk');
    const mine = path.join(app.getPath('desktop'), 'POS Pro.lnk');
    const read = f => { try { return fs.existsSync(f) ? shell.readShortcutLink(f).target : ''; } catch { return ''; } };
    const opts = { target: exe, cwd: path.dirname(exe), icon: exe, iconIndex: 0, appUserModelId: 'lk.pospro.desktop', description: 'POS Pro — Qyntrix IT Solutions' };
    if (same(read(pub))) { /* shortcut for all users is fine */ }
    else if (fs.existsSync(pub) && !same(read(pub))) { try { shell.writeShortcutLink(pub, 'replace', opts); } catch { shell.writeShortcutLink(mine, fs.existsSync(mine) ? 'replace' : 'create', opts); } }
    else if (!same(read(mine))) shell.writeShortcutLink(mine, fs.existsSync(mine) ? 'replace' : 'create', opts);
    fs.writeFileSync(mark, v);
  } catch (e) { console.warn('shortcut', e); }
}

function start() {
  fixShortcut();
  serveLocal();
  const okPerm = ['media', 'clipboard-sanitized-write', 'notifications', 'persistent-storage', 'fullscreen', 'fileSystem'];
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb, details) => {
    let o = ''; try { o = new URL(details.requestingUrl || wc.getURL()).origin; } catch { }
    cb(allowedOrigin(o) && okPerm.includes(perm));
  });
  session.defaultSession.setPermissionCheckHandler((wc, perm, origin) => allowedOrigin(origin) && ['media', 'persistent-storage', 'fileSystem', 'notifications'].includes(perm));

  win = new BrowserWindow({
    width: 1366, height: 820, minWidth: 900, minHeight: 600,
    title: 'POS Pro', icon: path.join(__dirname, 'build', 'icon.png'),
    backgroundColor: '#F4F6F8', show: false, autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });

  win.webContents.setWindowOpenHandler(({ url }) => { openOutside(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => {
    if (url.startsWith('file://')) { if (!ownFile(url)) e.preventDefault(); return; }   // only our own start / offline pages
    let o = ''; try { o = new URL(url).origin; } catch { }
    if (!allowedOrigin(o)) { e.preventDefault(); openOutside(url); }
  });
  win.webContents.on('did-fail-load', (e, code, desc, url, isMainFrame) => {
    if (!isMainFrame || code === -3 || mode !== 'online') return;
    win.loadFile(path.join(__dirname, 'offline.html'), { query: { url: ONLINE_URL, err: desc || String(code) } });
  });
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    else if (input.key === 'F5' || (input.control && input.key.toLowerCase() === 'r')) { win.webContents.reload(); e.preventDefault(); }
    else if (input.control && input.shift && input.key.toLowerCase() === 'i') { win.webContents.toggleDevTools(); e.preventDefault(); }
  });

  let closing = false;
  win.on('close', e => {
    if (closing || !mode) return;
    e.preventDefault();
    const r = dialog.showMessageBoxSync(win, { type: 'question', buttons: ['Close POS Pro', 'Cancel'], defaultId: 1, cancelId: 1, title: 'POS Pro', message: 'Close POS Pro?',
      detail: mode === 'online' ? 'Saved bills are safe. Bills made without internet are sent online the next time POS Pro opens with internet.' : 'All data is saved on this computer. Keep the automatic folder backup turned on.' });
    if (r === 0) {
      closing = true;                                          // last automatic backup, then close
      Promise.race([win.webContents.executeJavaScript('window.__bkNow ? window.__bkNow() : 0', true).catch(() => 0), new Promise(res => setTimeout(res, 5000))])
        .finally(() => { try { win.close(); } catch { } });
    }
  });

  ipcMain.handle('pos:chooseMode', (e, m) => { if (m === 'online' || m === 'offline') { writeMode(m); openMode(m); } });
  ipcMain.handle('pos:getMode', () => mode);
  ipcMain.handle('pos:machineId', () => machineId());
  ipcMain.handle('pos:licGet', () => licGet());
  ipcMain.handle('pos:licSet', (e, v) => licSet(v));
  ipcMain.handle('pos:comList', () => comList());
  ipcMain.handle('pos:comWrite', (e, port, b64) => comWrite(port, b64));
  ipcMain.handle('pos:bkInfo', () => ({ dir: bkDir(), extra: bkCfg().extra || '' }));
  ipcMain.handle('pos:bkWrite', (e, name, text) => bkWrite(name, text));
  ipcMain.handle('pos:bkChoose', async (e, off) => {
    if (off) { bkSave({ extra: '' }); return ''; }
    const r = await dialog.showOpenDialog(win, { title: 'Second backup folder (Google Drive / OneDrive / USB)', properties: ['openDirectory', 'createDirectory'] });
    if (r.canceled || !r.filePaths[0]) return null;
    bkSave({ extra: r.filePaths[0] }); return r.filePaths[0];
  });
  ipcMain.handle('pos:bkOpen', () => { fs.mkdirSync(bkDir(), { recursive: true }); return shell.openPath(bkDir()); });
  ipcMain.handle('pos:appVersion', () => app.getVersion());
  ipcMain.handle('pos:updCheck', () => updCheck());
  ipcMain.handle('pos:updGet', e => updGet(e.sender));
  ipcMain.handle('pos:updRun', () => updRun());

  buildMenu();
  const m = readMode();
  m ? openMode(m) : win.loadFile(path.join(__dirname, 'start.html'));
}

function openMode(m) {
  mode = m; buildMenu();
  win.setTitle(m === 'online' ? 'POS Pro' : 'POS Pro — Offline edition');
  win.loadURL(m === 'online' ? ONLINE_URL : LOCAL_URL);
}

async function switchMode() {
  const other = mode === 'online' ? 'offline' : 'online';
  const r = await dialog.showMessageBox(win, {
    type: 'warning', buttons: [`Switch to ${other.toUpperCase()}`, 'Cancel'], defaultId: 1, cancelId: 1, title: 'Switch mode',
    message: `Switch POS Pro on this computer to ${other} mode?`,
    detail: 'Online and offline keep separate data. Nothing is deleted — switching back shows the old data again.\n\nTo move products into the other mode, export them first (Backup & data → Products CSV) and import them there.'
  });
  if (r.response === 0) { writeMode(other); openMode(other); }
}

function buildMenu() {
  Menu.setApplicationMenu(Menu.buildFromTemplate([{
    label: 'POS Pro', submenu: [
      { label: 'Reload', accelerator: 'F5', click: () => win.webContents.reload() },
      { label: 'Full screen', accelerator: 'F11', click: () => win.setFullScreen(!win.isFullScreen()) },
      { type: 'separator' },
      { label: mode === 'online' ? 'Switch to OFFLINE mode (this computer only)…' : 'Switch to ONLINE mode (shop account)…', enabled: !!mode, click: switchMode },
      { type: 'separator' },
      { role: 'zoomIn' }, { role: 'zoomOut' }, { role: 'resetZoom' },
      { type: 'separator' },
      { label: 'About', click: () => dialog.showMessageBox(win, { title: 'POS Pro', message: 'POS Pro ' + app.getVersion(), detail: `Software by Qyntrix IT Solutions\nfacebook.com/QyntrixItSolutions\n\nMode: ${mode || 'not chosen'}\n${mode === 'online' ? ONLINE_URL : 'Data is stored on this computer only.'}` }) },
      { role: 'quit' }
    ]
  }]));
}

/* ---------- licence helpers (offline edition) ----------
   machine id: Windows MachineGuid (stays the same when POS Pro is reinstalled)
   trial / key record: kept in two places — the app data folder and the Windows registry (HKCU) */
const REG_KEY = 'HKCU\\Software\\QyntrixIT\\POSPro';
const licFile = () => path.join(app.getPath('userData'), 'licence.dat');
function reg(args) { return execFileSync('reg', args, { encoding: 'utf8', windowsHide: true, timeout: 5000 }); }
function machineId() {
  if (process.platform === 'win32') {
    try { const m = reg(['query', 'HKLM\\SOFTWARE\\Microsoft\\Cryptography', '/v', 'MachineGuid']).match(/MachineGuid\s+REG_SZ\s+([\w-]+)/i); if (m) return m[1]; } catch { }
  }
  const macs = Object.values(os.networkInterfaces()).flat().filter(i => i && !i.internal && i.mac && i.mac !== '00:00:00:00:00:00').map(i => i.mac).sort();
  return crypto.createHash('sha256').update(os.hostname() + '|' + ((os.cpus()[0] || {}).model || '') + '|' + macs.join(',')).digest('hex');
}
function licGet() {
  const out = [];
  try { out.push(fs.readFileSync(licFile(), 'utf8')); } catch { }
  if (process.platform === 'win32') {
    try { const m = reg(['query', REG_KEY, '/v', 'Lic']).match(/Lic\s+REG_SZ\s+(\S+)/); if (m) out.push(Buffer.from(m[1], 'base64').toString('utf8')); } catch { }
  }
  return out;
}
function licSet(v) {
  if (typeof v !== 'string' || v.length > 8000) return false;
  try { fs.writeFileSync(licFile(), v); } catch { }
  if (process.platform === 'win32') { try { reg(['add', REG_KEY, '/v', 'Lic', '/t', 'REG_SZ', '/d', Buffer.from(v).toString('base64'), '/f']); } catch { } }
  return true;
}

/* exact-match checks — no wildcards, no prefixes */
function ownFile(url) {
  try { const f = path.normalize(require('url').fileURLToPath(url)); return ['start.html', 'offline.html'].some(n => f === path.join(__dirname, n)); } catch { return false; }
}
function openOutside(url) {                                // open-redirect protection: only normal web / phone / mail / WhatsApp links leave the app
  let u; try { u = new URL(url); } catch { return; }
  if (!['https:', 'http:', 'mailto:', 'tel:', 'sms:', 'whatsapp:'].includes(u.protocol)) return;
  if ((u.protocol === 'https:' || u.protocol === 'http:') && (!u.hostname || u.username || u.password)) return;
  shell.openExternal(u.href);
}

/* ---------- in-app update (Windows) ----------
   version.json on the website says which version is newest, where the installer is and its SHA-256.
   The installer is downloaded, checked against that SHA-256, then run silently; POS Pro starts again by itself. */
const UPD_URL = 'https://pospro-lk.web.app/version.json';
const UPD_HOSTS = ['github.com', 'objects.githubusercontent.com', 'release-assets.githubusercontent.com', 'pospro-lk.web.app'];
let updInfo = null, updFile = null;
const verNum = v => String(v || '0').split('.').map(n => parseInt(n) || 0).reduce((a, n) => a * 1000 + n, 0);
async function updCheck() {
  try {
    const r = await net.fetch(UPD_URL + '?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return { error: 'HTTP ' + r.status };
    const j = await r.json(), cur = app.getVersion();
    updInfo = j;
    return { current: cur, latest: j.version, newer: verNum(j.version) > verNum(cur) && !!j.exe && /^[0-9a-f]{64}$/.test(j.exeSha256 || ''), notes: j.notes || {}, size: j.exeSize || 0, date: j.date || '' };
  } catch (e) { return { error: String(e.message || e) }; }
}
async function updGet(sender) {
  if (!updInfo) await updCheck();
  const j = updInfo; if (!j?.exe || !/^[0-9a-f]{64}$/.test(j.exeSha256 || '')) return { error: 'No update information' };
  let u; try { u = new URL(j.exe); } catch { return { error: 'Bad link' }; }
  if (u.protocol !== 'https:' || !UPD_HOSTS.includes(u.hostname)) return { error: 'Blocked link' };
  try {
    const r = await net.fetch(u.href, { redirect: 'follow' });
    if (!r.ok) return { error: 'Download failed (HTTP ' + r.status + ')' };
    const total = +r.headers.get('content-length') || j.exeSize || 0, hash = crypto.createHash('sha256');
    const file = path.join(os.tmpdir(), `POS-Pro-Setup-${String(j.version).replace(/[^\d.]/g, '')}.exe`), out = fs.createWriteStream(file);
    const reader = r.body.getReader(); let got = 0, last = 0;
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      hash.update(value); got += value.length;
      if (!out.write(Buffer.from(value))) await new Promise(res => out.once('drain', res));
      if (Date.now() - last > 300) { last = Date.now(); try { sender.send('pos:updProg', { got, total }); } catch { } }
    }
    await new Promise(res => out.end(res));
    if (hash.digest('hex') !== j.exeSha256) { try { fs.unlinkSync(file); } catch { } return { error: 'The downloaded file is not the right one (SHA-256 does not match). Nothing was installed.' }; }
    updFile = file; return { ok: true, version: j.version };
  } catch (e) { return { error: String(e.message || e) }; }
}
function updRun() {
  if (!updFile || !fs.existsSync(updFile)) return { error: 'Download the update first' };
  const { spawn } = require('child_process');
  // install into the same folder, for the same users (all users = Program Files) — so shortcuts keep working
  const dir = path.dirname(process.execPath), pf = [process.env.ProgramFiles, process.env.ProgramW6432, process.env['ProgramFiles(x86)']].filter(Boolean).map(x => x.toLowerCase());
  const all = pf.some(x => dir.toLowerCase().startsWith(x));
  spawn(updFile, [`/S --updated --force-run ${all ? '/allusers' : '/currentuser'} /D=${dir}`], { argv0: `"${updFile}"`, detached: true, stdio: 'ignore', shell: false, windowsVerbatimArguments: true }).unref();   // /D= must be last and not quoted
  setTimeout(() => app.quit(), 400);
  return { ok: true };
}

app.on('window-all-closed', () => app.quit());


/* ---------- receipt printer on a COM port (Bluetooth or USB) — no Windows driver needed ----------
   Pairing a Bluetooth printer (e.g. PT-210) in Windows creates "Standard Serial over Bluetooth link (COMx)".
   POS Pro sends ESC/POS bytes straight to that port. */
function btNameFor(mac) {
  try {
    const out = reg(['query', 'HKLM\\SYSTEM\\CurrentControlSet\\Services\\BTHPORT\\Parameters\\Devices\\' + mac.toLowerCase(), '/v', 'Name']);
    const hex = (out.match(/Name\s+REG_BINARY\s+([0-9A-F]+)/i) || [])[1]; if (!hex) return '';
    return Buffer.from(hex, 'hex').toString('utf8').replace(/\0.*$/s, '').trim();
  } catch { return ''; }
}
function comList() {
  if (process.platform !== 'win32') return [];
  const ports = new Map();
  try {
    const out = execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-Command',
      "Get-CimInstance Win32_PnPEntity | Where-Object { $_.Name -match '\\(COM\\d+\\)' } | ForEach-Object { $_.Name + '|' + $_.PNPDeviceID }"],
      { encoding: 'utf8', windowsHide: true, timeout: 15000 });
    for (const line of out.split(/\r?\n/)) {
      const [name, id = ''] = line.split('|'); const port = (name.match(/\((COM\d+)\)/) || [])[1]; if (!port) continue;
      const mac = (id.match(/&([0-9A-F]{12})_C/i) || [])[1] || '';
      const bt = /^BTHENUM/i.test(id), out_ = bt && mac && !/^0+$/.test(mac);
      ports.set(port, { port, name: (out_ && btNameFor(mac)) || name.replace(/\s*\(COM\d+\)/, ''), bt, best: out_ });
    }
  } catch { }
  try {                                                        // fallback: every serial port Windows knows
    const out = reg(['query', 'HKLM\\HARDWARE\\DEVICEMAP\\SERIALCOMM']);
    for (const m of out.matchAll(/REG_SZ\s+(COM\d+)/gi)) if (!ports.has(m[1])) ports.set(m[1], { port: m[1], name: 'Serial port', bt: false, best: false });
  } catch { }
  return [...ports.values()].sort((a, b) => (b.best - a.best) || a.port.localeCompare(b.port, 'en', { numeric: true }));
}
async function comWrite(port, b64) {
  if (process.platform !== 'win32') throw new Error('Only on Windows');
  if (!/^COM\d{1,3}$/.test(String(port))) throw new Error('Bad port');
  const data = Buffer.from(String(b64 || ''), 'base64'); if (!data.length || data.length > 3e6) throw new Error('Nothing to print');
  const job = (async () => {
    const fh = await fs.promises.open('\\\\.\\' + port, 'r+');
    try { for (let i = 0; i < data.length; i += 2048) { await fh.write(data.subarray(i, i + 2048)); await new Promise(r => setTimeout(r, 15)); } }
    finally { await fh.close().catch(() => { }); }
    return true;
  })();
  const t = new Promise((_, rej) => setTimeout(() => rej(new Error('The printer did not answer — is it on and paired?')), 30000));
  return Promise.race([job, t]);
}


/* ---------- automatic backup files (no browser permission prompts) ----------
   Documents\\POS Pro Backups, plus an optional second folder (Google Drive / OneDrive / USB). Keeps 60 files. */
const bkCfgFile = () => path.join(app.getPath('userData'), 'backup.json');
function bkCfg() { try { return JSON.parse(fs.readFileSync(bkCfgFile(), 'utf8')) || {}; } catch { return {}; } }
function bkSave(c) { try { fs.writeFileSync(bkCfgFile(), JSON.stringify({ ...bkCfg(), ...c })); } catch { } }
function bkDir() { return path.join(app.getPath('documents'), 'POS Pro Backups'); }
function bkWrite(name, text) {
  if (!/^pos-backup-[\w-]{1,40}\.json$/.test(String(name))) throw new Error('Bad backup name');
  if (typeof text !== 'string' || !text || text.length > 200e6) throw new Error('Nothing to save');
  const saved = [];
  for (const dir of [bkDir(), bkCfg().extra].filter(Boolean)) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      const f = path.join(dir, name), tmp = f + '.tmp';
      fs.writeFileSync(tmp, text); fs.renameSync(tmp, f); saved.push(dir);
      const old = fs.readdirSync(dir).filter(n => /^pos-backup-.*\.json$/.test(n)).sort().reverse().slice(60);
      old.forEach(n => { try { fs.unlinkSync(path.join(dir, n)); } catch { } });
    } catch (e) { console.warn('backup to', dir, e.message); }
  }
  if (!saved.length) throw new Error('Could not save the backup');
  return saved;
}
