# Ad Astra Addis

Website for Ad Astra Addis, an entertainment and experience center for Addis Ababa, opening for COP32 (8 to 19 November 2027). Static site on GitHub Pages at adastraaddis.com.

- `pnpm dev` runs it locally; `pnpm build` builds and prerenders `dist/`.
- The scroll film in `public/assets/world/` is one 15 s camera move sliced into five exact-frame chapters; every poster is the first frame of the clip beside it.
- Scene copy lives in `src/scroll-scrub-scenes.ts`; the page sections in `src/components/site/`; brand tokens in `src/site.css`.
- Deployed by `.github/workflows/pages.yml` on every push to `main`.
