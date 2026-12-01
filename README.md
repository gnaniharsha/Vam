# VAM Coffee House website (first version)

A single-page brand site: hero, our story (scroll-driven chapters), the full menu, gallery, visit/contact, and a footer with a Google map.

## Open it
Double-click `index.html`, or for the best result serve the folder, e.g. `npx serve .` and open the address it prints.

## Files
- `index.html` the page
- `assets/site.css`, `assets/site.js` styles and animations (no libraries)
- `assets/menu.js` the menu as data; after editing it run `node tools/build-menu.mjs` to rebuild the menu inside index.html
- `assets/photos/*.webp` the cafe's own photos (from its Zomato listing), full size and `-sm` thumbnails
- `assets/vam-logo.svg`, `assets/vam-mark.svg` the logo traced to vector (full lock-up, and the mark alone); the page embeds the mark in site.css
- `assets/photos/src-*.jpg` the original downloads, kept for reference (not used by the page)

## Still needed from the cafe
- An email address, if they want one listed
- Confirm the Oreo Crème price (299 is assumed; the menu image was unclear)
- Any newer photos, especially people, the team and evenings
