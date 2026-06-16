# The Heritage Collection - Implementation Plan & Layout Breakdown

This workspace contains **The Heritage Collection**—a premium, luxury, editorial-grade frontend website template bundle for high-end real estate brokers. 

---

## Architectural & Design Token Rules

1. **Color Palette**:
   - **Background**: `#F9F6F0` (Muted Warm Sand/Stone)
   - **Charcoal Text**: `#1A1A1A` (Rich, soft dark text for high legibility, avoiding stark `#000`)
   - **Forest Green**: `#1E362D` (Deep, elegant brand base tone)
   - **Brass/Gold**: `#C5A880` (Warm accents for borders, links, or highlighted texts)
   - **Stone Muted**: `#E5DED4` (Soft dividers and card borders)
2. **Typography Hierarchy**:
   - **Headers (`H1`, `H2`, `H3`)**: `'Futura', 'Jost', sans-serif` (Timeless, architectural geometric sans-serif)
   - **Body & Small Labels**: `'Roboto', sans-serif` (Clean, modern, highly readable sans-serif)
   - **Google Fonts Loaded**: `Jost` (for Futura fallback/headers support) and `Roboto` (for body text).
3. **Grid & Asymmetry**:
   - Rigid 12-column Grid.
   - Micro-overlaps using relative offsets (e.g., negative margins, absolute elements, shifted text content).
4. **Whitespace**:
   - Deep padding (`py-24` / `py-28` / `my-20`) to emulate reading a physical high-end editorial lookbook.

---

## Atomic Components List (`/components`)

We will create modular, copy-pasteable HTML snippets inside `/components` for easy export:
1. `components/navbar.html`: Sticky editorial-grade header.
2. `components/footer.html`: Sophisticated multi-column footer.
3. `components/provenance-timeline.html`: Linear chronological history of properties.
4. `components/lookbook-grid.html`: Asymmetric image blocks with text offsets.
5. `components/property-tabs.html`: Tab-based brokerage showcases.
6. `components/admissions-form.html`: Narrative "Query" submission card.
7. `components/construction-timeline.html`: Pre-construction milestones.
8. `components/unit-viewer.html`: Interactive layout switcher.

---

## Deliverables in Workspace Root

1. **`estate-portfolio.html`** ("The Architectural Legacy Showcase")
   - Focus: A single historical/custom estate.
   - Rich textual narrative + large full-screen cinematic banner with Three.js background canvas animation and GSAP scroll parallax.
   - Historical provenance section.
   - Asymmetric multi-image lookbook collage.
2. **`brokerage-hub.html`** ("The Boutique Partner Funnel")
   - Focus: A high-end real estate agency/partnership hub.
   - Large founder-story block with overlay graphics.
   - Tabbed showcases for premium listings.
   - "Admissions Query" narrative funnel form.
3. **`pre-construction-heritage.html`** ("The Classic Residence Launch")
   - Focus: Legacy restoration or luxury pre-construction projects.
   - Interactive progress/restoration steps.
   - Asymmetrical floorplan layout list & details switcher.

---

## Interactivity Stack

- **Three.js Hero Animation**: Loaded via CDN. Generates an interactive canvas with a slow-flowing particle constellation or abstract architectural lines in gold/brass (`#C5A880`) over deep forest green (`#1E362D`) backgrounds.
- **GSAP Scroll Reveal**: Headings will rise and fade in (`y: 30`, `opacity: 0` -> `y: 0`, `opacity: 1`) smoothly as the user scrolls.
- **Card Hover**: On hover, the image inside property card scales up (`scale: 1.06`) while its container/border remains rigid (`overflow-hidden`).

---

## Verification & Checks
A local sandboxed test server will verify typography, responsive scaling at 375px, 768px, and 1440px, and output visual screenshots inside the `/documentation/visual_checks/` folder.
