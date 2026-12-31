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

The website is static HTML with Tailwind's CDN and external photography. The PWA caches its local shell; full offline styling and imagery are not guaranteed.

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
