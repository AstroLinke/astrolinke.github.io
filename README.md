# AstroLinke — Official organization website

An independent scientific computing and experimental research initiative by **NerdHook (Mizui)**.

- Intended official URL: https://astrolinke.github.io/
- Organization: https://github.com/AstroLinke
- Website source of truth: this repository, `AstroLinke/astrolinke.github.io`.
- Original source: `mizukaze554/AstroLinke`.

## Projects

GravitySimulator is an experimental Android gravity and atmosphere simulator. OneLife is an early artificial-life simulation prototype. Local seeded and random-start runs have been reported; no spontaneous life or independently validated scientific result has been established. Repository: https://github.com/AstroLinke/OneLife.

## Preview locally

Run `python3 -m http.server 8000` in this repository and open http://localhost:8000/.

The website is static HTML with shared local CSS/JS and external photography. The PWA caches its local shell; full offline styling and imagery are not guaranteed.

## Publish

If using GitHub Free for organizations, the website repository must be public. Review its files and history before changing visibility; keep research repositories private if desired. In Settings > Pages select Deploy from a branch, main, / (root), then Save. The site URL above is the target, not a claim of a successful deployment.

## Updating the website

For the existing local clone:

```sh
git fetch website
git switch main
git merge --ff-only website/main
git push website main
```

Alternatively clone this organization repository directly. Do not force-push the original personal repository over organization website updates.

## Verification

Check the homepage, mobile menu, project sections, relative icon paths and the custom 404 page. Confirm GitHub Pages deployment and HTTPS separately.

Keep credentials and private experiment data out of the public site. See https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site.

## Research blog and Google Search Console

Burmese-first static HTML articles: https://astrolinke.github.io/blog/. Original diagrams are under `blog/images/`; technical documentation is maintained in https://github.com/AstroLinke/OneLife. The sitemap lists the home page, blog index and all three articles. Each article has its own canonical URL, metadata and BlogPosting structured data. Keep the existing Google verification meta tag in the homepage head. In Search Console use the URL-prefix property `https://astrolinke.github.io/`, HTML tag verification, and submit `sitemap.xml`. Verification and indexing must be confirmed separately in Search Console. See https://support.google.com/webmasters/answer/9008080 and https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap.

## Language versions

English home: / ; Burmese home: /my/. English blog: /en/blog/ ; Burmese blog: /blog/ (original URLs preserved). Each article has paired canonical and hreflang links. The sitemap lists all ten language pages. Explicit article URLs stay in that language. The first neutral homepage visit uses a country-only GeoJS request; MM selects Burmese, other known countries English. Failure falls back to browser Burmese language preference, otherwise English. A manual choice is saved locally and takes priority. DNT/GPC disables IP lookup. GeoJS receives the visitor IP as part of the network request; the site does not store IP addresses. See https://www.geojs.io/privacy/. Google recommends separate language URLs and visible links: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites/.

## Shared visual design

All ten language pages and the 404 page use `/site.css` and `/site.js`, with one original space background, identical responsive navigation, consistent cards, typography and footer, and accessible staggered scroll reveals. No Tailwind CDN is needed. The original Unsplash background requires a network connection; a solid dark fallback is provided. Keep metadata and article URLs intact when adding pages.

### Cache-safe visual releases

All pages load the same versioned local assets (`site-v8.css`, `site-v8.js`). The service worker uses network-first for known assets and navigation, with exact-URL offline fallback. On future visual releases, update the asset filenames and service-worker cache version together. The original space photograph is shared across all pages; it remains externally hosted.

## Client-side navigation

The shared `site-v9.js` progressively enhances the ten static routes. Internal page and language links fetch HTML, swap header/main/footer, update the browser history and page metadata, and preserve the shared background. Back/Forward restores saved scroll positions. Same-page anchors remain in the document; external links, modified clicks, downloads and new tabs retain normal browser behavior. Failed fetches fall back to ordinary navigation. Article cards use a single full-surface anchor; project cards use a stretched primary link without blocking their secondary links or details. Country-based homepage language selection is integrated in the router. Search engines and browsers without JavaScript still receive complete static HTML. The PWA precaches the same ten routes and versioned assets.
