# MELT

A fictional Los Angeles ice cream campaign and local shopping demo, built with React, TypeScript, Vite and CSS. The stores, people, recipes, availability and fulfillment are invented. No backend, analytics, payment collection or order submission.

## Run locally

Use Node 22.12+ and npm. From the folder containing package.json run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production preview run `npm run build` then `npm run preview`. Serve the files over HTTP. Opening the HTML directly from disk can block ES modules.

## Verify

```sh
npm test
npm run build
npx playwright install chromium
npm run e2e
```

Vitest checks pricing in integer cents, quantity handling, edits, exclusions and deterministic recommendations. Playwright starts its own production preview at 127.0.0.1 on port 4173. It exercises all 12 flavors and themes, filters, box sizes, duplicate pints, drag and tap swaps, replacement, removal, persistence, both checkout modes, mobile navigation, the quiz and shop selection. Rebuild before running browser tests after changes. Layouts were reviewed at 375, 430, 768, 1440 and 1920 CSS pixels in Chromium.

## Publish to GitHub Pages

1. Put this directory's contents, including .github, at the root of a repository such as **melt**.
2. Under Settings → Pages choose **GitHub Actions** as the source.
3. Push to main or run **MELT Pages** manually from Actions. The workflow tests, builds and deploys dist. Its environment URL points to the published site.

The Vite base is relative. Hash links work on a project subpath or custom domain without rewrites. The workflow supplies SITE_URL to build an absolute Open Graph image URL. For other hosts set SITE_URL to the full public site URL before building and serve dist at that location.

## Configuration and interactions

- src/model.ts holds recipes, tags, flavor colors, pairings, box prices, shopping logic and LA locations. Preserve flavor indices when updating the catalog. They link product art, saved bag entries, suggested pairings and shop stock. Change the storage key if you reorder products.
- src/main.tsx holds the shopping UI and the fictional $6 delivery fee. Pickup is free. Only bag contents persist in localStorage under melt-bag-v1. Draft boxes and quiz answers live in memory. Checkout clears the bag.
- Focus the flavor spotlight and press the left or right arrow, swipe, or use its buttons. In the builder choose a pint name for details and + to add. Select a filled position and then another to swap, or select + to replace. Tab and Enter work without dragging. Editing a line updates all copies on that line.
- The quiz ranks by matching tags and listed ingredients, with catalog order breaking ties. Exclusions remove recipes before ranking. You may see fewer than three options. The quiz does not change existing box contents. Fictional ingredient lists cannot establish allergen safety.
- Shop hours use America/Los_Angeles and update every 30 seconds. Each shop has its own illustrated neighborhood in src/Neighborhood.tsx. These fictional maps are not for navigation.
- src/Brand.tsx contains the custom SVG lettering, smile seal and product label composites. The CSS uses local fonts, responsive layouts and reduced-motion overrides. No runtime image generation or remote asset requests.

## Assets

Original AI-generated food, packaging mockups, fictional people and store photography created with OpenAI image generation for this project. WebP files in public include matching indexed scoop and ingredient shots (scoops use 360, 700 and 1254 pixel responsive variants), pint mockups, a seasonal campaign, the hero and shop scenes. The custom M favicon and share artwork derive from this identity. DM Sans and Caprasimo are bundled via Fontsource under the SIL Open Font License. Icons are from Lucide React under the ISC license. See public/licenses for notices.
