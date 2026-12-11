# Mikems Hair website

Four-page site (Home, Shop, About, Contact) built with React, Vite, React Router and Lucide icons. Orders and enquiries go through WhatsApp (2348135079396).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # test the build locally
```

## Edit the content
- **Business details, phone, address, WhatsApp number:** `src/data/site.js`
- **Products:** `src/data/products.js`. Edit, copy or delete any entry. Leave `price: ""` to show "Price on request", or set e.g. `price: "₦00,000"`. Add a category name to `CATEGORIES` to get a new filter button.
- **Product photos:** drop new images in `src/assets/`, import them at the top of `products.js` and set `image`. The current four are placeholders cropped from the storefront photo; replace them with real product photos.
- **Hero / About photo:** `src/assets/hero.webp`
- **Colours and fonts:** variables at the top of `src/index.css`

## Before going live
- Facebook link is set to `https://www.facebook.com/Mikemshair`. Confirm it opens the right page (`src/data/site.js`, `index.html`).
- After deploying, change `og:image` in `index.html` to the full address, e.g. `https://your-domain.com/og.jpg`.
- Structured data in `index.html` only contains verified details (name, phone, address, Facebook).

## Upload to GitHub
```bash
git init
git add .
git commit -m "Mikems Hair website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mikems-hair.git
git push -u origin main
```

## Deploy on Vercel
1. Go to vercel.com, sign in with GitHub and choose **Add New > Project**.
2. Import the `mikems-hair` repository.
3. Vercel detects Vite automatically (build command `npm run build`, output `dist`). Click **Deploy**.
4. `vercel.json` makes page links like `/shop` work when refreshed.
