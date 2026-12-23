# Yahya Ahmed — Portfolio (Next.js)

Built with Next.js 14 (App Router), Three.js, Lenis and React.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Requires Node 18.17 or newer.

## Project structure

```
app/
  layout.js            fonts, metadata (from content/site.json)
  page.js              entry
  globals.css          design tokens, shared classes, responsive breakpoints
content/               ← ALL text, links, images and section order live here
  site.json            name, email, menu, socials, particle settings
  sections.json        section order, on/off, label, 3D scene
  hero.json  about.json  projects.json  toolkit.json
  capabilities.json  process.json  stats.json  testimonials.json  footer.json
components/
  Site.jsx             page assembly + section REGISTRY
  layout/              Header, Menu, Preloader, Cursor, ProgressRail, Footer
  sections/            Hero, About, Work, Toolkit, Capabilities, Process, Stats, Testimonials
    toolkit/           ToolkitDesktop (3D drum), ToolkitMobile (swipe tiles)
    capabilities/      CapabilityVisual (animated card illustrations)
  three/               ParticleScene, formations (particle shapes), shaders, SceneCanvas
  ui/                  SectionHeading, Media (image with placeholder)
  project/             ProjectPage, ProjectHero, Figure, NextProject, blocks/ (case-study blocks)
app/work/[slug]/       dynamic case-study route (only projects with mode "page")
content/projects/      one JSON per case study
lib/
  pageEngine.js        light engine for inner pages (no WebGL)
  projects.js          server-side loader for case studies
  links.js             decides page vs external link
  engine.js            single rAF loop: smooth scroll, reveals, cursor, preloader, pinned sections, 3D
  store.js             small global state shared by engine and components
  text.js              split / scramble / odometer text effects
public/images/         put your images here
```

## Editing content

Edit the JSON files in `content/`. Every list (projects, tools, capabilities, steps, stats, testimonials, clients, menu, socials) can grow or shrink, and the layouts adapt.

**Headings** are arrays of lines. Add `"outline": true` to a line to make it outlined:

```json
"title": [{ "text": "PROJECTS THAT" }, { "text": "SPEAK THROUGH", "outline": true }]
```

## Adding images

1. Put files in `public/images/...` (folders for projects, testimonials and clients are already there).
2. Reference them from JSON with a path starting at `/images`:
   - Project: `"image": "/images/projects/nova.jpg"` (landscape, about 1600×1000)
   - Testimonial avatar: `"avatar": "/images/testimonials/sara.jpg"` (square)
   - Client logo: `"logo": "/images/clients/nova.svg"` (white or light logo)

An empty value shows the built-in placeholder.

## Projects: case study page or external link

Every card in `content/projects.json` has a `mode`:

- `"mode": "external"`: the card and its button open `url` (the project's own domain) in a new tab.
- `"mode": "page"`: the card opens `/work/<slug>` on this site. Its content lives in `content/projects/<slug>.json`.

**Add a case study:**

1. Add the card to `projects.json` with a unique `slug` and `"mode": "page"`.
2. Copy `content/projects/nova.json` to `content/projects/<slug>.json` and edit it.
3. Put images in `public/images/projects/<slug>/`. Aim for 4–5 per page: a cover plus image, gallery or other blocks.

To switch a project between modes, change `mode` only. External projects get no page, and `/work/<slug>` returns 404.

**Case study blocks** (in `blocks`, rendered in order):

| type | fields |
|---|---|
| `text` | `label`, `lead` (large, highlights on scroll), `title`, `paragraphs[]` |
| `image` | `src`, `caption` (full-bleed) |
| `gallery` | `images[{src, caption}]` (two-up with offset parallax) |
| `list` | `label`, `title`, `items[{title, text}]` |
| `stack` | `label`, `items[{name, role}]` |
| `metrics` | `label`, `note`, `items[{value, suffix, label}]` (count-up) |
| `quote` | `text`, `name`, `role`, `initials`, `avatar` |

A block with `label` becomes a numbered chapter shown in the header ticker. To add a new block type, create it in `components/project/blocks/` and register it in `blocks/index.js`.

The project page is statically generated (SEO-friendly), loads no Three.js and shares the Header, Menu, Footer and Cursor with the homepage.

## Sections

`content/sections.json` controls the page:

- **Reorder:** move entries.
- **Hide:** `"enabled": false`.
- **3D scene:** `"scene"` (0–7) picks which particle shape and camera pose plays while that section is on screen.

Numbering such as (02), (03) and the header ticker update automatically.

**Add a new section:**

1. Create `components/sections/MySection.jsx`. Copy `Stats.jsx` as a starting point. It receives `id, scene, label, num`, and its root `<section>` must keep `id`, `data-scene` and `data-label`.
2. Add a JSON file in `content/` for its text.
3. Register it in `components/Site.jsx` → `REGISTRY`.
4. Add `{ "id": "my-section", "component": "MySection", "label": "MY SECTION", "scene": 6, "enabled": true }` to `sections.json`.

## Animation hooks (data attributes)

Use these attributes on any element to animate it; no extra code is needed:

| attribute | effect |
|---|---|
| `data-split="1"` | characters slide up when the element enters the viewport |
| `data-fade="1"` (+ `data-d="0.1"` delay) | fades and rises in |
| `data-scr="1"` | scramble-text reveal (mono labels) |
| `data-rise="1"` | scroll-linked rise and scale |
| `data-words="1"` | words light up as you scroll |
| `data-odo="40" data-suf="+"` | rolling number counter |
| `data-magnetic="1"` | magnetic hover (desktop) |
| `data-cursor="link / view / open / drag"` | cursor state |

## Settings

`content/site.json → settings`:

- `particleMood`: `Electric`, `Cyan` or `Mono`
- `particleGlow`: `Soft` or `Bright`

## Notes

- The site renders on the client (`ssr: false`) because it depends on WebGL and window size.
- `prefers-reduced-motion` is respected: smooth scroll and heavy motion are turned off.
- The custom cursor only runs on fine-pointer (mouse) devices.
- Mobile uses fewer particles and a lower pixel ratio.
