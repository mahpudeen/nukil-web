# Nukil Media — Landing Page

Landing page resmi **Nukil Media** dibangun dengan **Astro + Tailwind CSS v4** (static SSG, zero JavaScript runtime, font self-hosted) untuk performa maksimal dan kesiapan audit API YouTube / TikTok / Meta.

## Struktur Penting
- `src/data/site.ts` — ubah domain, email (`halo@nukil.my.id`), dan seluruh link sosial media cukup di file ini.
- `src/pages/index.astro` — halaman utama (Hero, Ekosistem Kanal, Standar Editorial, Kolaborasi & Kreator).
- `src/pages/privacy.astro` — Kebijakan Privasi (+ ringkasan Inggris untuk App Audit).
- `src/pages/terms.astro` — Syarat & Ketentuan (+ ringkasan Inggris untuk App Audit).
- `src/pages/takedown.astro` — Prosedur hak cipta & permintaan takedown 1×24 jam.
- `public/og-image.png`, `public/favicon.svg`, `public/robots.txt`, `public/_headers`.

## Menjalankan Lokal
```bash
npm install
npm run dev
```

## Build & Deploy ke Cloudflare Pages
1. Push repo ini ke GitHub.
2. Di **Cloudflare Pages**, pilih repo → **Framework preset: Astro**.
3. Build command: `npm run build` | Output directory: `dist`.
4. Tambahkan custom domain (mis. `nukil.my.id`) dan sesuaikan `SITE.url` / `SITE.domain` di `src/data/site.ts`, `public/robots.txt`, serta env `SITE_URL` jika domain berbeda.
