# Cloudflare Pages deployment

The existing Vercel build is unchanged when `CF_PAGES` is not set. Cloudflare Pages sets `CF_PAGES=1` (set it explicitly for local builds).

- Build command: `npm run build`
- Build output directory: `out`
- Project root: repository root

## Verify before changing the domain

1. Deploy this build to a Pages preview. Compare `/`, `/awards`, `/genz-campaign`, and `/seminar` to the current site. Check on desktop and mobile. Verify thumbnails, opening and closing a work's video modal, YouTube playback, the closed voting state, and the existing awards flow.
2. Confirm the HTML does not reference `/_next/image`. The browser uses the existing HTTPS image URLs directly in the Pages build.
3. Record the current DNS record for `agrivision-genz-2025.metagri-labo.com` (target, TTL, and proxy status). Attach that domain through the Pages project's Custom domains workflow, then use the DNS target Pages gives you. Change only the record for this specific host. Leave the Vercel project and its domain association in place during verification.
4. Check TLS and the same routes on the existing public URL. If activation or validation fails, restore the previous DNS record and verify Vercel serves the site again. Pause Vercel only after the cutover has been verified.

Cloudflare docs: [static site](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/), [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).
