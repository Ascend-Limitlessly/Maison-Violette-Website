MAISON VIOLETTE — Luxury Perfume Website
Design by Ascend Limitlessly

HOW TO USE
Open index.html in a browser. It works offline because the fonts are included.
To go live, upload the whole folder (index.html + assets) to GitHub Pages, Netlify or any web host.

FOLDER STRUCTURE
index.html                      Page markup
assets/css/style.css            All styles (layout, animations, responsive rules)
assets/css/fonts.css            Local @font-face rules
assets/js/main.js               Hero carousel, product tabs, collection slider, bag counter,
                                FAQ accordion, scroll animations, waitlist form,
                                product search (search icon, "/" key or Ctrl+K)
assets/fonts/                   Poppins (200–600) and Cormorant Garamond (500, italic) .woff2 files
assets/images/logo.svg          Full logo (mark + wordmark)
assets/images/logo-mark.svg     "V" monogram
assets/images/favicon.svg       Browser tab icon
assets/images/products/         Every bottle as .svg (scalable) and .png (transparent, 880 × 1280)
                                hero-1/2/3 are the three hero carousel bottles
assets/images/mockup/           Full homepage mockup image, plus the same image in 4 parts

EDITING CONTENT
Products, prices, hero slides, reviews and FAQs are arrays near the top of each section in
assets/js/main.js (look for const H, PC, P, C, T, Q; search keywords live in const NOTES). Products, prices and reviews are sample
content: replace them with real ones before launch.
To use real product photos, swap the bottle() output for <img src="assets/images/products/...">.
