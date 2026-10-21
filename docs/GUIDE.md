# How this site works

A guide for reading this codebase if you know JavaScript and React but are new to Astro.

## Astro in one minute

Astro builds **plain HTML at build time**. By default, no JavaScript is sent to the browser.

- `.astro` files are like React components that only run once, on the server or at build time. They output HTML and then disappear. There's no `useState` and no `onClick`.
- When a part of the page needs interactivity, you drop in a normal **React component** and tell Astro to load it in the browser with a `client:*` directive. These interactive pieces are called **islands**.

On this site, almost everything is static `.astro`. Only two React islands exist: the scroll story and the prototype.

## Anatomy of an `.astro` file

```astro
---
// 1. Frontmatter: plain JS/TS that runs at build time (like the body of a React component before `return`).
import Layout from '../layouts/Layout.astro';
const { lang } = Astro.props;      // props, like function Component({ lang })
const title = 'Hello';
---

<!-- 2. Template: HTML with {expressions}, like JSX -->
<Layout lang={lang}>
  <h1 class="text-4xl">{title}</h1>
  {items.map((i) => <li>{i}</li>)}
</Layout>
```

Differences from JSX:
- Use `class`, not `className`.
- `<slot />` works like `{children}` in React.
- No hooks or event handlers. Those go in a React island.

## Folder map

```
astro.config.mjs        Site URL, React integration, i18n (en at /, id at /id/), Tailwind
src/
  pages/                Every file here becomes a URL (file-based routing)
    index.astro           → /
    work/retail-pos.astro → /work/retail-pos
    id/...                → /id/... (Indonesian versions)
  layouts/Layout.astro  Shared <html>, <head> (SEO tags), header nav, footer
  components/
    Home.astro          Home page sections: hero, work cards, about, contact
    CaseStudy.astro     The one template used by all 3 case study pages
    ScrollStory.tsx     React island: feature list with a sticky phone that swaps screens
    Prototype.tsx       React island: Figma-like clickable prototype
  content/              The text and data for each case study (EN + ID)
    retail-pos.ts
    restaurant-pos.ts
    business-dashboard.ts
  i18n.ts               All home page text in EN and ID, plus contact info and stack
  work.ts               The list of case studies shown as cards on home
  styles/global.css     Tailwind import + color tokens (light/dark)
public/media/           Screenshots (.webp), served as-is at /media/...
docs/GUIDE.md           This file
PLAN.md                 Decisions and phases
```

Rule of thumb: **text lives in `content/` and `i18n.ts`, layout lives in `components/`, and URLs live in `pages/`.**

## How a case study page is put together

Follow `/work/restaurant-pos` from URL to screen:

1. **`src/pages/work/restaurant-pos.astro`** is tiny. It imports the content and passes it into the template:
   ```astro
   <CaseStudy lang="en" slug="restaurant-pos" c={restaurantPos.en}
              playStore={playStore} screens={protoScreens('en')} device="tablet" />
   ```
   The Indonesian page in `src/pages/id/work/` is the same, but with `lang="id"` and `.id`.

2. **`src/content/restaurant-pos.ts`** holds everything specific to that app:
   - `en` / `id` objects: title, intro, facts, `steps` (the 4 features), `arch` (under the hood).
   - `protoScreens(lang)`: the prototype screens and their tap areas.

3. **`src/components/CaseStudy.astro`** renders the sections in order: hero, scroll story, prototype, under the hood, back link.

To change wording, edit only the content file. To change the look of every case study at once, edit `CaseStudy.astro`.

## The two React islands

In `CaseStudy.astro`:

```astro
<ScrollStory client:visible steps={c.steps} device={device} />
<Prototype client:visible lang={lang} screens={screens} device={device} />
```

`client:visible` means: render the HTML at build time, then load the React code in the browser only when the component scrolls into view. Without a `client:*` directive, a React component renders as static HTML with no interactivity.

### `ScrollStory.tsx`

- It renders the feature list. An `IntersectionObserver` watches which feature is in the middle of the screen and stores its index in `active` (`useState`).
- On desktop, the sticky phone on the right shows `steps[active].media`. `AnimatePresence` from Motion animates the swap.
- On mobile, each feature shows its own phone inline (`lg:hidden` / `hidden lg:block`).
- With `device="tablet"`, the frame is landscape 16:10 instead of a 9:20 phone.

### `Prototype.tsx`

- `screens` is a list like:
  ```ts
  { id: 'menu', title: 'Menu', img: '/media/.../menu-empty.webp',
    hotspots: [{ x: 37.3, y: 12.8, w: 15.4, h: 24.6, to: 'order', label: 'Add Americano' }] }
  ```
- Each **hotspot** is an invisible button positioned in **percent** of the screen (`left: x%`, `top: y%`, …), so it scales with the frame. Tapping it calls `setId(h.to)`, which switches to that screen.
- Tapping anywhere else flashes all hotspots, like Figma does. In dev mode it also logs the tapped x/y percent to the browser console. That's how you find coordinates for a new hotspot.

### Adding a prototype screen

1. Put the screenshot in `public/media/<app>/proto/name.webp`.
2. Add `{ id: 'name', title, img: m('name'), hotspots: [] }` to `protoScreens`.
3. Run `npm run dev`, open the page, click the spot on the screenshot, and copy the x/y from the console.
4. Add a hotspot on the previous screen that points `to: 'name'`.

## Two languages

- `astro.config.mjs` sets English as the default with no prefix (`/`) and Indonesian under `/id/`.
- Each page exists twice (`pages/...` and `pages/id/...`) and passes `lang` down.
- Text is looked up by language: `t[lang]` in `i18n.ts`, `retailPos[lang]` in content files.
- `Layout.astro` builds the language toggle link (`altPath`) and the `hreflang` SEO tags.

## Styling

- **Tailwind v4.** Classes are written directly in the markup. There's no separate CSS per component.
- Colors are tokens in `global.css` under `@theme` (`bg`, `surface`, `ink`, `muted`, `line`, `accent`), so classes look like `bg-surface text-muted`. Dark mode overrides the same tokens in `@media (prefers-color-scheme: dark)`, so components don't need `dark:` variants for colors.
- Responsive prefixes: `sm:` ≥640px, `lg:` ≥1024px. Example: `hidden lg:block` means hidden on mobile and shown on desktop.

## Commands

```
npm run dev       Dev server at http://localhost:4321 (hot reload)
npm run build     Build the static site into dist/
npm run preview   Serve dist/ locally to check the real build
npx astro check   Type-check .astro and .ts files
```

If the browser shows "Failed to fetch dynamically imported module" after installing a package, restart with `npx astro dev --force`.

## Common edits

| I want to… | Edit |
|---|---|
| Change home text, contact, stack | `src/i18n.ts` |
| Change a card on home | `src/work.ts` |
| Change case study wording or features | `src/content/<app>.ts` |
| Change the layout of all case studies | `src/components/CaseStudy.astro` |
| Change colors | `src/styles/global.css` (`@theme`) |
| Add a new case study | New content file + 2 pages (en/id) + entry in `work.ts` |

## Suggested reading order

1. `src/pages/index.astro` → `src/components/Home.astro`: a plain Astro page.
2. `src/layouts/Layout.astro`: props, `<slot />`, SEO head.
3. `src/pages/work/retail-pos.astro` → `src/content/retail-pos.ts` → `src/components/CaseStudy.astro`.
4. `src/components/Prototype.tsx`: plain React, the part you already know.
5. `src/components/ScrollStory.tsx`: React + IntersectionObserver + Motion.

Official docs worth a skim: "Astro components", "Islands architecture" and "Routing" at docs.astro.build.
