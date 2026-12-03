# FloraVision

A responsive plant storefront demo built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

The implementation follows the supplied visual reference, but the UI is now real website markup: visible copy is HTML text, product controls are interactive elements, forms use editable inputs, and the page is organized with semantic sections.

## Getting started

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
app/
  layout.tsx          root layout, local DM Sans and Indie Flower fonts, metadata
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

- Navigation, product search, demo cart controls, and carousels are keyboard reachable.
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

## Hosting

Use Node.js 22 or newer. Vercel can detect Next.js from the repository root.
On Render, use a Node web service with `npm ci && npm run build` and
`npm start -- --hostname 0.0.0.0 --port "$PORT"`. Both routes use the
bundled catalogue, assets, and fonts. There is no database or payment backend.
The cart is local to the open page.

To enable newsletter signup, set `NEXT_PUBLIC_SUBSCRIBE_URL` before building
to a public endpoint that accepts JSON `{"email":"…"}` and permits requests
from the deployed site's origin. Keep provider credentials on that endpoint's
server. An unset URL displays an unavailable message when a visitor submits
the form. Rebuild after changing the URL.
To display social links, add the public profile URLs to
`NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_X_URL`, or `NEXT_PUBLIC_LINKEDIN_URL`.

Run `npm run lint` and `npm run build` to diagnose build failures. Check paths
in `data/flora.ts` against the case-sensitive files in `public` if images are
missing.
