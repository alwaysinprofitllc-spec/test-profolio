# AIP Studios DFW — Portfolio (Next.js + Tailwind)

**Deploy without GitHub (manual upload):**
1. Go to https://vercel.com/new → **Upload**.
2. Upload this entire folder as a zip.
3. Vercel builds and hosts the site. Copy the `.vercel.app` URL.
4. In Squarespace DNS, add a CNAME like `portfolio` → `cname.vercel-dns.com`.
5. In Vercel project settings → Domains → add `portfolio.yourdomain.com` and follow verification.

**Edit your details (app/page.tsx):**
- `BOOKING_URL` → your Square appointment link.
- `EMAIL`, `PHONE`, `ADDRESS`, `INSTAGRAM_URL`.
- Replace the Work thumbnails and add your reel (swap the placeholder with a YouTube/Vimeo iframe).

**Local dev (optional):**
```bash
npm i
npm run dev
```
