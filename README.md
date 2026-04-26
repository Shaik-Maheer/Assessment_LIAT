# West Edmonton Mall Interactive Sales Deck

A browser-based, non-linear **interactive sales deck** built for high-stakes pitching across leasing, sponsorship, and event sales.

This project is intentionally designed as a **digideck experience** (not a traditional website), optimized for:
- Live screen-share sales calls
- Standalone async prospect review
- Fast navigation to business-specific storylines

## Live Story Focus
Subject property: **West Edmonton Mall (Edmonton, Alberta)**

Core objective: create immediate emotional buy-in while moving viewers toward commercial actions:
- Lease inquiry
- Sponsorship conversation
- Event booking

## What’s Included
- Cinematic opening hero with autoplay video
- Non-linear floating navigation (jump to any section)
- Story sections:
  - Opening
  - Why This Property
  - Retail
  - Luxury
  - Dining & Lifestyle
  - Attractions & Entertainment
  - Events & Platform
- Expandable Phase 2 architecture with working modules:
  - Events Module
  - Sponsorship Module
  - Leasing Paths Module
  - Venue Opportunity Module
- Inline CTA rail for conversion actions
- Scroll progress indicator
- Lazy-loaded embedded videos for performance
- Responsive layout for desktop and tablet (mobile-friendly)

## Tech Stack
- HTML5
- CSS3 (custom design system, no UI framework)
- Vanilla JavaScript (ES modules)

No build step is required.

## Project Structure

```text
.
├── index.html
├── README.md
└── src
    ├── data
    │   └── property-data.js
    ├── js
    │   └── main.js
    └── styles
        └── main.css
```

## Run Locally
From the project root:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

## Deployment
Because this is static, it can be deployed directly to:
- Vercel
- Netlify
- GitHub Pages

### GitHub Pages quick path
1. Push this folder to a public GitHub repo.
2. In repo settings, enable Pages from `main` branch root.
3. Use the generated URL as your live submission link.

## Design Decisions
- **Deck-first UX:** fixed nav + modular sections to support non-linear sales flow.
- **Video-first storytelling:** every major section includes a dedicated video frame, not just static imagery.
- **Premium visual language:** cinematic gradients, restrained chrome, high-contrast typography, and editorial pacing.
- **Expansion-ready data model:** sections/modules are data-driven (`property-data.js`) so new modules can be added without structural rewrite.

## Performance Notes
- Lazy loading for section video embeds via `IntersectionObserver`
- Zero JS/CSS framework overhead
- Lightweight architecture and no runtime dependencies

## AI Usage
AI was used for:
- Rapid content architecture design (section sequencing and module decomposition)
- UI system drafting and refinement
- Interaction implementation acceleration (navigation, drawer behavior, lazy media loading)

## Media and Data Reference Inputs
Publicly available sources were used to shape narrative/statements:
- West Edmonton Mall official info page: https://www.wem.ca/info/about
- Triple Five WEM profile: https://www.triplefive.com/wem/
- West Edmonton Mall official YouTube channel: https://www.youtube.com/@OfficialWEM
- Example official videos used in embeds:
  - https://www.youtube.com/watch?v=RsBh4ejeTOg
  - https://www.youtube.com/watch?v=ukRrNgz95Xs
  - https://www.youtube.com/watch?v=9gTamy8eQvE

## Next Improvements (if more time)
- Add venue floorplan overlays and capacity calculators
- Add segmented leasing funnels by category with custom pitch narratives
- Add CRM-ready lead capture form with qualification logic
- Add analytics events for section engagement + CTA attribution
- Replace reused video sources with a broader official media library mix
# Assessment_LIAT
# Assessment_LIAT
