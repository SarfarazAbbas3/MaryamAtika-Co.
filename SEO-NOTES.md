# SEO / GEO setup notes

1. Replace `YOURDOMAIN.com` with the real domain everywhere
   (VS Code: Ctrl+Shift+H, search `https://YOURDOMAIN.com`, replace with `https://www.yourrealdomain.com`).
2. Submit `https://yourdomain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
3. Create and verify a Google Business Profile (same name, address and phone as the footer).
4. Add real social profile URLs in the footer and add them as `sameAs` in the JSON-LD on each page.
5. Contact and quote forms are not connected to anything yet; connect them to email or a form service.
6. Replace the counter numbers (13634 / 15934 / 11884) with real figures, or remove them.

## New design (home page)
Hero is now an animated isometric scene (css/scene.css, js/scene.js). Inner pages (About, Services, Contact) still use the old layout.

## 3D hero
Home hero is real 3D (js/scene.js + js/three.min.js, Three.js MIT license). Works offline, no CDN needed.
