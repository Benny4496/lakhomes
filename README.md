# Lak Home

Lak Home is a responsive, static one-page website for the door showroom in Thrissur, Kerala. It uses the supplied Lak Home logo and local hero/product sample images. Sample visuals are illustrative only; confirm actual products, stock, specifications, services, partner details, and all business claims with the owner before publishing.

## Technology

- React with functional components and hooks
- Vite and JavaScript
- Plain CSS
- Lucide React icons
- npm

There is no backend, database, CMS, login, checkout, or booking calendar.

## Install and run

From the project directory:

```sh
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` writes the production site to `dist/`. `npm run preview` serves that build locally.

## Project structure

```text
public/images/             Supplied logo and local hero/product/service/partner images
src/components/layout/     Sticky header, navigation, footer
src/components/common/     Shared buttons, container, heading and WhatsApp link
src/components/cards/      Product, service, partner and feature cards
src/sections/              Independently maintained homepage sections
src/data/                  Navigation, slides, products, services, partners, features
src/utils/                 Brand/config constants and WhatsApp message utilities
src/styles/                Design tokens, global, layout and responsive styles
src/App.jsx                Homepage composition
src/main.jsx               React entry point and stylesheet imports
```

## Images

Supplied files currently used by the site:

- Logo: `public/images/logo/Premium Gold Lak Home Logo.png`
- Hero: `public/images/hero/hero-01.jpg` through `hero-03.jpg`
- Product samples: `public/images/products/product-01.jpg` through `product-07.jpg`

Add future files to the matching `public/images/` subfolder and reference them with root-relative URLs (for example, `/images/products/product-08.jpg`). Keep their correct aspect ratio and use descriptive alt text. Product images on the page are explicitly presented as illustrative sample visuals and not as confirmed stock.

## Updating content

- Edit hero images, alt text and slide copy in `src/data/heroSlides.js`.
- Edit product name, category, image, optional SKU and description in `src/data/products.js`. The current entries are generic sample labels; replace them only with owner-confirmed details.
- Edit the introduction, vision and optional image in `src/data/company.js`.
- Add verified services to `src/data/services.js`. Draft entries are visibly marked until approved.
- Add partner names, logo paths and verified website URLs to `src/data/partners.js`. No partners are currently supplied.
- Edit feature cards in `src/data/features.js`. The present value statements are draft placeholders requiring owner approval.
- Edit section copy directly in each file in `src/sections/`. The company introduction and vision need approved copy.
- Change navigation labels and anchor links in `src/data/navigation.js`.

## WhatsApp configuration

The provided number is centralized as `WHATSAPP_PHONE` in `src/utils/constants.js` and is currently set to `+9874563210`. It has **not** been verified for the correct international country code or WhatsApp registration. Confirm both with the business owner before production. The website opens a prefilled WhatsApp message in a new tab; visitors review and send the message themselves. A website click does not book a demo or send a message automatically.

General, demo, product and service message templates are defined in `src/utils/constants.js` and `src/utils/whatsapp.js`.

## Components and accessibility

`App.jsx` composes the page from reusable layout elements and section components. Section content is data-driven where it repeats. The mobile navigation supports keyboard use, Escape to close, and focus return; the hero carousel has keyboard-operable controls, pauses on hover/focus, and does not autoplay when reduced motion is requested. Images below the fold are lazy-loaded, anchor targets account for the sticky header, and interactive controls have visible focus styles.

## Before production / deployment

Confirm the WhatsApp number and account, approve company/vision/feature/service copy, confirm product details and availability, and supply any approved partner logos/names/URLs. Remove or replace all visible draft notices after that review. The built `dist/` folder can be deployed to any static hosting provider; configure the host to serve `index.html` for the site root.

## Deploying to GitHub Pages

The `.github/workflows/deploy.yml` workflow builds the site and deploys it to GitHub Pages whenever a commit is pushed to `master` (or when manually run from the Actions tab with `master` selected). Vite uses the `/lakhomes/` base path in GitHub Actions so local images and the favicon resolve from this repository's Pages URL.

One-time repository setup: open **Settings → Pages** and set the build/deployment source to **GitHub Actions**. Then push to `master` or run **Deploy Lak Home to GitHub Pages** from the Actions tab, selecting `master`. Once the workflow succeeds, the site is available at `https://benny4496.github.io/lakhomes/`.
