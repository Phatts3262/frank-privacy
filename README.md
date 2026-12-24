# Frank: website

Public website for the Frank app.

## Structure

- `index.html`: home page (https://frank-app.net/)
- `privacy.html`, `terms.html`: the legal pages the app opens
- `fix/`: a fix someone shared from the app (`/fix/?id=...`)
- `r/`, `404.html`: invite links (`/r/CODE`) go straight to the App Store; any other lost link gets a page
- `tokens.css`: colours, sky, font and buttons for every page. The design is the app's own, Daylight: see "Design: Daylight" in the app's `CLAUDE.md`
- `site.css`, `site.js`: the home page. `legal.css`, `fix/card.css`: the other pages
- `theme.js`: light or dark, and the sky for the visitor's own hour. Runs before the page is drawn
- `assets/daylight/`: pictures made for the web from the app's own. `assets/fonts/`: Mona Sans and its licence

No build step, no trackers, nothing loaded from other sites.

The old pictures in `assets/` are no longer used by any page. Keep `app-store-icon.png`, `frank-avatar.png` and `frank-helping.png`: links shared before 1.4.0 point to them.

## Updating

1. Edit the HTML files
2. Commit and push to `main`
3. GitHub Pages auto-deploys within 1-3 minutes

## Custom Domain (Optional)

To use a custom domain (e.g., frank-app.net):

1. At your DNS provider, add a CNAME record: `www` -> `phatts3262.github.io`
2. For apex domain, add A records:
   - 185.199.108.153
   - 185.199.109.153
   - 185.199.110.153
   - 185.199.111.153
3. In this repo: Settings > Pages > Custom domain > enter your domain
4. Check "Enforce HTTPS"
