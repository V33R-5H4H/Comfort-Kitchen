# Comfort Kitchen & Waffle Studio

An interactive **Rolodex Cookbook**, adaptive recipe guide, and personal recipe book manager built as an offline-ready Progressive Web App (PWA).

## Project Structure

```text
├── index.html             # App entry point (GitHub Pages ready)
├── manifest.webmanifest   # PWA install metadata & shortcuts
├── sw.js                  # Offline Service Worker cache
├── .gitignore             # Excludes OS junk & raw PDFs
├── README.md              # Setup & deployment guide
├── IMPROVEMENTS.md        # Feature roadmap
└── src/
    ├── styles.css         # Responsive light/dark theme & 3D Rolodex CSS
    ├── recipes.js         # 8 built-in recipes + 14 animated SVG aids
    └── app.js             # Rolodex wheel/swipe, timers, Cook Mode, Manager & Gist Sync
```

---

## How to Host & Use on Both Laptop and Phone

### Step 1: Initialize Git & Push to GitHub
Open a terminal inside this project folder and run:

```bash
git init
git add .
git commit -m "Initial commit: Comfort Kitchen & Waffle Studio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 2: Enable GitHub Pages (Free HTTPS Hosting)
1. Go to your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~1 minute and open your live URL:
   `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

### Step 3: Install on Your Phone (PWA)
- **iPhone (Safari):** Open the GitHub Pages URL → tap **Share** → **Add to Home Screen**.
- **Android (Chrome):** Open the URL → tap **⋮ Menu** → **Install App** (or **Add to Home Screen**).
- Once installed, it opens full-screen, works offline, and enables Wake Lock and Voice Commands.

### Step 4: Sync Custom Recipes & Shopping List Between Phone & Laptop
Because GitHub Pages is static, `localStorage` stays on each device unless you sync:
1. On GitHub, go to **Settings → Developer settings → Personal access tokens → Tokens (classic)** → **Generate new token** with only the **`gist`** scope checked.
2. On your **Laptop**: Open the app → click **Manage** → expand **Phone ↔ Laptop Sync (GitHub Gist)** → paste your token (leave Gist ID blank) → click **Push to Cloud**. Copy the generated **Gist ID**.
3. On your **Phone**: Open **Manage → Phone ↔ Laptop Sync** → paste the **Gist ID** and **Token** → click **Pull from Cloud**.
4. Whenever you add a recipe or update your shopping list on either device, click **Push to Cloud** (and **Pull from Cloud** on the other).
