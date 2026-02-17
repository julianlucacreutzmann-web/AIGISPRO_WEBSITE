# AIGIS PRO – Marketing Website

Professionelle Landing Page und Sub-Pages zur Vermarktung von AIGIS PRO.

## Struktur

- **index.html** – Landing Page
- **warum-datenschutz.html** – Warum datenschutzsichere KI?
- **preise.html** – Preismodelle
- **style.css**, **main.js**, **logo-light.svg** – Styles, Scripts, Logo (flache Struktur für einfaches Deployment)

## Lokal starten

```bash
cd website
python3 -m http.server 8765
```

Dann: http://localhost:8765

---

## Deployment (Vercel & GitHub Pages)

### Wichtig: Alle Dateien hochladen

Nicht nur `index.html` – auch **css/**, **js/** und **assets/** müssen mit hochgeladen werden. Ohne diese Ordner fehlen Styles, Skripte und das Logo.

### Vercel

1. **Root Directory setzen:** Projekt → Settings → General → **Root Directory** auf `website` setzen
2. Oder: Nur den Inhalt von `website/` in ein separates Repo legen und dieses deployen
3. Deploy auslösen – Vercel erkennt die statischen HTML-Dateien automatisch

### GitHub Pages

**Option A – Website als Root:**
1. Repo → Settings → Pages
2. Source: Deploy from a branch
3. Branch: main (oder dein Branch)
4. **Folder: / (root)** – dann müssen die Website-Dateien im Repo-Root liegen:
   - `index.html`, `css/`, `js/`, `assets/` direkt im Root (nicht in `website/`)

**Option B – Website-Ordner nutzen:**
1. Repo → Settings → Pages
2. Source: Deploy from a branch
3. Branch: main
4. **Folder: /website** (falls GitHub das anbietet)
5. Oder: Ein separates Repo nur für die Website, mit den Inhalten von `website/` im Root

### Prüfen, ob alles lädt

1. Seite öffnen
2. F12 → Network (Netzwerk)
3. Prüfen, ob `style.css`, `main.js`, `logo-light.svg` mit Status 200 geladen werden
4. Bei 404: Pfade oder Root Directory prüfen
