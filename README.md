# d-konsertic — Concert Tickets (Static Demo)
This is a lightweight static ticketing site for concerts. It includes:
- Featured events grid
- Search bar (artist/city/title)
- Simple cart (add/remove) + demo checkout URL
- Contact form
- Responsive layout

## Deploy on GitHub Pages
1. Create a public repo named `d-konsertic` in your GitHub account (Dinymnr).
2. Upload these files: `index.html`, `styles.css`, `script.js`, `README.md` to the root.
3. Go to **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main** (root) → **Save**.
4. Your site will be available at: `https://Dinymnr.github.io/d-konsertic/`

## Customize
- Edit events in the `<script>window.DK_EVENTS = [...]</script>` block in `index.html`.
- Replace Unsplash images with your own posters.
- Adjust prices, date, city, and venue as needed.
- Colors can be changed in `styles.css` under `:root{...}`.
