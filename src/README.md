# POS Pro — Desktop app (Electron) v3.3.0

First start asks how the computer will be used:
- **Online shop** — opens https://pospro-lk.web.app (shop account, many tills, works offline after first start, updates itself on every `firebase deploy`).
- **Offline – this computer only** — runs the copy of POS Pro inside the .exe (`web/` folder). No internet, no Firebase. Data stays on this computer.

Switch later: press **Alt** → POS Pro → Switch mode. Online and offline keep separate data.

## Build (Windows)
```
npm install
npm run dist
```
→ `dist\POS-Pro-Setup-3.3.0.exe`

When the POS itself changes, copy the new `public` folder into `web/` (delete `web/sw.js`), raise `version` in package.json and build again — only the OFFLINE edition needs a new .exe; the online mode updates by itself.

Shortcuts: F5 reload · F11 full screen · Ctrl+Shift+I developer tools · Alt menu
