# Portfolio Website

Personal portfolio site for **Ibrahim Onur Erbil** — full-stack developer and designer.

Built with vanilla HTML, CSS, and JavaScript. No build step required.

## Live demo

After deployment, your site will be available at:

**GitHub Pages:** `https://onurrbl.github.io/portfolio-website/`

## Project structure

```
portfolio-website/
├── index.html          # Main page
├── style.css           # Styles
├── script.js           # Project modal & interactions
├── favicon.svg         # Site icon
├── 404.html            # Not found page
├── media/              # Images and screenshots
└── .github/workflows/  # GitHub Pages deploy workflow
```

## Run locally

Open `index.html` in your browser, or use a local server:

```bash
# Python
python3 -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

## Deploy

### GitHub Pages (recommended)

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `master` — the included workflow deploys automatically.

Your site will publish to `https://onurrbl.github.io/portfolio-website/`.

### Vercel

1. Import the repo at [vercel.com](https://vercel.com).
2. Leave the framework preset as **Other** (static site).
3. Deploy — no build command needed.

### Netlify

1. Import the repo at [netlify.com](https://netlify.com).
2. Set **Publish directory** to `.` (root).
3. Deploy — no build command needed.

## Before you deploy

- Update the `og:image` URL in `index.html` if you use a custom domain or different GitHub Pages path.
- Optional: compress large images in `media/` (especially screenshots) for faster loading.

## Contact

- Email: onurer.bil12@gmail.com
- GitHub: [github.com/onurrbl](https://github.com/onurrbl)
