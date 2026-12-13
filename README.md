# Brew & Bloom Café

A modern, responsive cafe website built with **React + TypeScript + Vite**, deployed on **Netlify**.

🌐 **Live site:** https://cafe-website-demo-1.netlify.app/

## Features
- Home, About, Menu (Coffee / Snacks / Meals / Desserts), Quality, Gallery, Reviews, Contact
- Order / Requirement form: client messages reach the owner by **email** and **WhatsApp**
- Google Map, opening hours, floating WhatsApp button
- Fully responsive (mobile, tablet, desktop)

## Tech Stack
React 18 · TypeScript · Vite · Plain CSS · Web3Forms (email) · Netlify (hosting)

## Run Locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Build for Production
```bash
npm run build
npm run preview
```

## Receive Client Messages on Email
1. Go to https://web3forms.com, enter the **owner's email**, and the Access Key is mailed to you.
2. **Local:** copy `.env.example` to `.env` and paste the key:
   ```
   VITE_WEB3FORMS_KEY=your-access-key
   ```
3. **Netlify:** Site configuration → Environment variables → Add a variable
   - Key: `VITE_WEB3FORMS_KEY`
   - Value: your access key
4. Redeploy: Deploys → Trigger deploy → **Clear cache and deploy site**

> The "Send on WhatsApp" button works without any key.

## Customize the Cafe
| What to change | File |
|---|---|
| Name, phone, WhatsApp number, address, hours, map | `src/config.ts` |
| Menu items, prices, gallery, reviews | `src/data.ts` |
| Colors | `:root` variables at the top of `src/index.css` |
| Photos | Put images in `public/images/` and use paths like `/images/latte.jpg` |

Tip: use photos at least 1000px wide so they stay sharp.

## Deploy on Netlify
1. Push this project to GitHub (`package.json` must be at the repo root).
2. Go to https://app.netlify.com → **Add new site** → **Import an existing project** → choose GitHub → select this repo.
3. Build settings (auto-filled by `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add the `VITE_WEB3FORMS_KEY` environment variable (see above) and click **Deploy**.

Every `git push` to `main` redeploys the site automatically.

## Project Structure
```
├── public/            # favicon and static images
├── src/
│   ├── components/    # Navbar, Hero, About, Menu, Quality, Gallery, Reviews, OrderForm, Contact, Footer
│   ├── config.ts      # cafe details
│   ├── data.ts        # menu, gallery, reviews
│   ├── App.tsx
│   └── index.css
├── netlify.toml
└── .env.example
```
