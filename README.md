# SoulCircle Website — Iteration 1

A responsive static website implementation based on the approved SoulCircle desktop and mobile homepage concepts.

## Run locally
No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a browser, or run a local server from this folder:
   - Python: `python -m http.server 8000`
   - Then visit `http://localhost:8000`

## Project structure
- `index.html` — page structure and content
- `styles.css` — visual system and responsive breakpoints
- `script.js` — mobile navigation, horizontal carousels and testimonial modal
- `assets/` — logo and image crops extracted from the supplied approved design references

## Responsive behaviour
- Desktop: full navigation, split hero, side-by-side event and testimonial layouts, six-column services.
- Tablet: compact navigation and adaptive service grid.
- Mobile: hamburger on the LEFT, centered logo, Register on the RIGHT; stacked hero/banner; swipeable event and video testimonial carousels; two-column services.

## Before production
The screenshots were the only supplied image source, so the bundled image assets are crops from those design references. Replace them with original high-resolution photographs and the original transparent logo when available.

The event dates, community statistics, rating and testimonial names are sample content copied from the approved visual direction. Confirm them before publishing.

To connect real video testimonials, set the `data-video` value on each `.video-card` in `index.html` to an approved MP4 URL. The modal player is already wired in `script.js`.

Update registration, WhatsApp, Instagram, contact and social URLs to the school's real destinations. Google Fonts are loaded from Google Fonts; system fallbacks are included.
