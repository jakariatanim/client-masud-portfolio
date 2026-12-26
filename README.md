# Client Masud Portfolio & Admin CMS

A modern, dark-mode creative portfolio and visual `/admin` CMS built for **Md. Masud Rana** (Video Editor, Graphic Designer & Meta Marketer) using **Next.js App Router (TypeScript)**, **Tailwind CSS**, **Drizzle ORM**, and **Turso (libSQL)**.

## Highlights

- **Public Portfolio (`/`):**
  - Deep Slate (`#141b24`) dark-only studio design with `Space Grotesk`, `Inter`, and `JetBrains Mono`.
  - GPU-accelerated animations (`ScrollProgressBar`, `Reveal`, `SpotlightCard` with 3D tilt, `RoleRotator`, `StudioTicker`, `ToolsMarquee`, `InteractiveServices`, `LiveTelemetry`, `CopyEmailButton`).
  - Media-only Lightbox modal (`youtube-nocookie.com` auto-play embeds + full-size image viewer) and smooth FAQ accordion.
- **Visual Studio Editor (`/admin`):**
  - 3-panel live editor covering Navigation, Hero (with Free Size / Full Body & client-side AI background removal), Services, Projects, Workflow, About & Tools, Education, Certifications, CV PDF, FAQ, Contact, Footer, Privacy Policy, Inbox, Settings, and Account.
  - PBKDF2-SHA256 (`600,000` iterations) + HMAC-SHA256 `HttpOnly` cookie auth, Zod validation, `Origin` CSRF checks, rate limiting, and signed Cloudinary direct uploads.
- **Contact & SEO:**
  - `POST /api/contact` persists inquiries to Turso before sending email alerts via Resend.
  - Dynamic `opengraph-image`, per-project `/work/[slug]` metadata, `sitemap.xml`, `robots.txt`, and security headers.

## Local Setup

1. **Clone & install dependencies:**
   ```bash
   git clone https://github.com/jakariatanim/client-masud-portfolio.git
   cd client-masud-portfolio
   npm install
   ```

2. **Configure `.env.local` from `.env.example`:**
   - Set `DATABASE_URL` and `DATABASE_AUTH_TOKEN` (Turso or `file:./local.db`)
   - Set `SESSION_SECRET` (32+ random characters)
   - Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` (for initial admin login)
   - Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_FOLDER_PREFIX`
   - Optionally set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`

3. **Migrate & seed:**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. **Run locally:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` (public) and `http://localhost:3000/admin` (CMS).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run `next typegen` + `tsc --noEmit` |
| `npm test` | Run Node test suite |
| `npm run build` | Production build |
| `npm run db:migrate` | Apply Drizzle migrations |
| `npm run db:seed` | Seed portfolio data |
| `node scripts/db-backup.mjs export backups/out.json` | Export content tables to JSON |
