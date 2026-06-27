# FloraVision

A responsive plant storefront built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

The implementation follows the supplied visual reference, but the UI is now real website markup: visible copy is HTML text, product controls are interactive elements, forms use editable inputs, and the page is organized with semantic sections.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
app/
  layout.tsx          root layout, Inter font, metadata
  page.tsx            home route
  globals.css         base resets, focus states, shared visual primitives
  product/
    page.tsx          framed storefront preview route

components/
  FloraVisionPage.tsx semantic storefront sections and reusable UI components

data/
  flora.ts            navigation, product, featured plant, and review content
```

## Routes

| Path | What it is |
|------|------------|
| `/` | Homepage with hero, trending plants, top sellers, reviews, O2 feature, and footer |
| `/product` | Framed storefront preview using the same accessible implementation |

## Accessibility and interaction notes

- Navigation, product actions, carousel controls, social links, and CTAs are keyboard reachable.
- Focus states are visible through the shared `.focus-brand` utility.
- The newsletter email field is a real editable `<input type="email">`.
- Plant and avatar imagery include meaningful `alt` text.
- Reference images are used only as cropped visual assets for plants and portraits; visible text is rendered as HTML.

## Changing images manually

Add your replacement files anywhere under `public/`, for example:

```text
public/images/aglaonema.png
public/images/cactus.png
public/images/review-shelly.jpg
```

Then update the `image.src` values in `data/flora.ts`:

```ts
image: {
  src: "/images/aglaonema.png",
  alt: "Aglaonema plant in a white ceramic pot",
}
```

Use `position` only when you need to crop/reposition an image inside its frame.

## Build

```bash
npm run build
npm start
```
