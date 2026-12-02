# Teapot Lore

Parked "coming soon" site for Teapot Lore (@teapot.lore), served at https://teapotlore.com.
Astro static site, deployed to Cloudflare Workers static assets (`wrangler.toml`).
A push to `main` triggers a Cloudflare build and deploy.

```
npm install
npm run dev       local server at http://localhost:4321
npm run build     static build to dist/
```

## Layout

```
src/config/site.ts          name, tagline, blurb, status, platform links
src/pages/index.astro       landing page
src/components/Backdrop.astro   the channel's animated background
src/styles/tokens.css       brand colours and type (generated, do not edit here)
src/styles/fonts.css        @font-face for the self-hosted fonts in public/fonts
src/styles/channel.css      channel-specific look
src/styles/global.css       layout shared by all three channel sites
public/brand/               logo and mark SVGs
public/og.png               1200x630 share image
```

`tokens.css`, `fonts.css`, `public/fonts/` and `public/brand/` come from the
brand kit in the SocialChannels repo (`brand/vfx/`). Change the brand there
and copy the files across, rather than editing them here.

To add a platform link once an account exists, fill in its `url` in
`src/config/site.ts`.

## Deploy

Cloudflare dashboard > Workers & Pages > Create > Import a repository > this
repo. Build command `npm run build`, deploy command `npx wrangler deploy`,
production branch `main`. Then add the custom domain teapotlore.com under the
Worker's Settings > Domains & Routes.

No analytics, no cookies, no third-party requests. Security headers are in
`public/_headers`.
