# Team Dispute — Premium Credit Sweep Site

Ultra-moderan, visokokonvertujući sajt za premium credit sweep (7–14 dana) i funding.

## Run locally

Open `index.html` in your browser.

Or with a simple dev server:

1. `npm init -y`
2. `npm i -D live-server`
3. `npx live-server --open=./index.html --port=5173`

## Customize

- Replace the Calendly URL in `index.html` and `assets/js/app.js` (`data-url` and `initPopupWidget`).
- Replace the Formspree endpoint (`form action`) with yours or wire up your backend.
- Update SEO meta and JSON-LD in `<head>`.
- Colors, typography, accents live in `assets/css/styles.css`.

## Deploy

- Netlify / Cloudflare Pages / GitHub Pages — deploy static files directly.
- Vercel — as Static.

## Legal pages

- `privacy.html`, `terms.html`, `disclaimer.html` — update per your jurisdiction and counsel.

## Optional integrations

- Analytics: add GA4 / Meta Pixel snippets to `index.html`.
- Chat: add Crisp/Tidio just before `</body>`.

## Design notes

- 3D / animated background (Vanta/Three.js).
- GSAP reveal animations and floating cards.
- Dark palette with gold accents for a high-ticket feel.
