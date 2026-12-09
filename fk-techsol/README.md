# FK TechSol Website

Static site (HTML, CSS, vanilla JS). No build step, no backend, free on GitHub Pages.

```
index.html      page content and metadata
css/style.css   styling and brand colors (:root variables)
js/main.js      editable content: services, products, portfolio, WhatsApp
assets/         favicon and images
```

## Edit content
Open `js/main.js` and change the arrays at the top.
- **Products:** set `versions`, `url` (your real Odoo Apps Store link) and `image` (e.g. `assets/po-approval.png`).
- **Portfolio:** replace placeholder text and images only with verified projects.
- **WhatsApp:** set `CONFIG.whatsapp` (digits with country code).
- Put images in `assets/`, compressed (WebP/JPEG, under 200 KB each).

## Contact form
GitHub Pages is static, so the form cannot send email by itself. Use a free form service:
1. Create a form at https://formspree.io and copy its ID.
2. In `index.html`, replace `YOUR_FORM_ID` in the form `action`.
Until then the form shows a "not connected" message and sends nothing.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Deploy on GitHub Pages
1. On GitHub: **New repository**, name it e.g. `fk-techsol-website`, set Public, create it.
2. Upload these files to the repo root (Add file > Upload files), or:
   ```
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/fk-techsol-website.git
   git push -u origin main
   ```
3. Repo **Settings > Pages**: Source "Deploy from a branch", Branch `main`, folder `/ (root)`, Save.
4. After a minute the site is live at `https://<your-username>.github.io/fk-techsol-website/`.

## Custom domain later
1. Buy a domain, then in **Settings > Pages > Custom domain** enter it and save (this creates a `CNAME` file).
2. At your DNS provider: `www` CNAME to `<your-username>.github.io`; for the apex domain add A records to GitHub's Pages IPs (listed in GitHub's docs).
3. Tick **Enforce HTTPS** when available, then update `og:url`/canonical in `index.html`.
