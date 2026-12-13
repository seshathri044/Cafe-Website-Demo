# Brew & Bloom Café – React + TypeScript + Vite

## Run locally
```bash
npm install
npm run dev
```

## Receive client messages on your email
1. Go to https://web3forms.com, enter the OWNER's email, get the Access Key by mail.
2. Local: copy `.env.example` to `.env` and paste the key.
3. Vercel: Project > Settings > Environment Variables > add `VITE_WEB3FORMS_KEY` = your key, then Redeploy.

## Change cafe details
Edit `src/config.ts` (name, phone, WhatsApp number, address, hours, map).
Edit `src/data.ts` (menu items, prices, gallery, reviews).
Replace photos: put your images in `public/images/` and use paths like `/images/latte.jpg`.

## Deploy
Push to GitHub > vercel.com > Add New Project > import repo > Deploy (Vite is auto-detected).
