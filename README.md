# Chandan Bhowmick — GitHub Pages Portfolio

Zero-dependency static portfolio built for **GitHub Pages** with:
- Editorial dark/light dual theme (`data-theme="dark"` default, warm paper light mode)
- Interactive Hero Architecture Console (`Platform`, `Search & ELK`, `AI & IIoT`)
- IIT Roorkee (CEC) Forward Deployed AI Engineering credential spotlight
- Filterable Production Case Studies with bespoke SVG schematics & slide-over detail drawer
- Career timeline, Technical Matrix, Education & Recognition
- `⌘K` / `Ctrl+K` quick-jump command palette + one-click copy email
- SEO meta tags, Open Graph metadata, JSON-LD `Person` schema

## Privacy Note
Your phone number and offer-letter financial/internal details were intentionally **omitted** so this site is safe to publish publicly on GitHub Pages.

## Before Publishing
1. Open `app.js` and update `PROFILE.github` with your real GitHub URL (`https://github.com/<your-username>`).
2. Optionally add your GitHub URL inside the `"sameAs"` array in `index.html` (and add a GitHub button in the hero / contact sections).
3. Double-check the batch date label for the IIT Roorkee program (`Batch · Dec 2026` — currently reflects the offer letter's tentative start date).

## Deploy to GitHub Pages (3 steps)
1. Create a public GitHub repo named `chandanbhowmick6136.github.io`.
2. Push this folder's files (`index.html`, `styles.css`, `app.js`, `favicon.svg`) to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/chandanbhowmick6136/chandanbhowmick6136.github.io.git
   git push -u origin main
   ```
3. In GitHub repo **Settings → Pages**, verify **Source** is set to `Deploy from a branch` (`main` / `/ (root)`). Your site will go live at `https://chandanbhowmick6136.github.io/`.

## Local Preview
```bash
python3 -m http.server 4173
```
Then open `http://localhost:4173`.
