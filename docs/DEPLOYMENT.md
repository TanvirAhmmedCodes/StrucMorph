# Deployment & Google Indexing Guide

## 1. GitHub Pages
- **Repository:** https://github.com/TanvirAhmmedCodes/StrucMorph
- **Live URL:** https://tanvirahmmedcodes.github.io/StrucMorph/

1. Push the `StrucMorph` directory to the public GitHub repository (`TanvirAhmmedCodes/StrucMorph`).
2. Open **Settings > Pages**.
3. Set Source to **Deploy from a branch**, select `main` and `/ (root)`.
4. Save and wait 1 to 2 minutes for your live URL to go live.

## 2. Vercel or Netlify
- Import `TanvirAhmmedCodes/StrucMorph` directly.
- Leave Build Command empty and Output Directory set to `.` (root).

## 3. Google Search Console Indexing
1. Confirm `https://tanvirahmmedcodes.github.io/StrucMorph/` is set in `index.html`, `robots.txt`, and `sitemap.xml` (or replace it with a custom domain if you connect one).
2. Verify ownership in Google Search Console (HTML tag or DNS).
3. Submit `https://tanvirahmmedcodes.github.io/StrucMorph/sitemap.xml` under **Sitemaps**.
4. Request indexing for the home URL using **URL Inspection**.
