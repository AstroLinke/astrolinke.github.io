# AstroLinke

Independent scientific computing and experimental research by **NerdHook (Mizui)**.

- GravitySimulator: experimental Android gravity and atmosphere simulation.
- Genesis: proposed bounded digital evolution and abiogenesis research; phase 0, no simulation results.

## Website

Static HTML with a Tailwind CDN dependency, external imagery, and a PWA manifest/service worker. No build required. Some styling and images require internet access; full offline support is not claimed.

Preview with `python3 -m http.server 8000` from the repository root and visit http://localhost:8000/.

## Organization website deployment

This repository is the source. The intended organization website is https://astrolinke.github.io/ (not necessarily live yet).

1. Create an empty public repository named `astrolinke.github.io` under the AstroLinke organization (do not initialize with a README).
2. Clone this source repository and add the new remote:

```sh
git clone git@github.com:mizukaze554/AstroLinke.git
cd AstroLinke
git remote add website git@github.com:AstroLinke/astrolinke.github.io.git
git push website main
```

3. In the new repository, Settings > Pages > Build and deployment, select Deploy from a branch, main, / (root), then Save.
4. Verify the deployed website on mobile and desktop, all project links, PWA manifest and service worker. Review any public contact information and external assets before publishing.
5. Future edits can be pushed to both origin and website.

The research repositories may remain private. The website describes their status without claiming scientific validation. Keep private source, secrets and experiment data out of the public website.

Official GitHub Pages documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
