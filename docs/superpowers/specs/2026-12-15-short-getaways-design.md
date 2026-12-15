# "Short Getaways" homepage section — design

**Date:** 2026-12-15 · **Size:** small change

## Intent
A seasonal homepage section promoting winter stays at Althea as a base for two nearby ski areas (Trikala Korinthias with the Ziria Ski Center, and Kalavryta with the Chelmos Ski Center), in English and Greek. Content and visibility are managed in WordPress, so the hotel can show it in winter and hide it afterwards.

## Goals / non-goals
- Goals: one section on `/` and `/el`, placed **after About (brand intro) and before Rooms**; an on/off switch; an optional booking button (switch + label + link, empty link = central booking link); changes live within seconds like all content.
- Non-goals: several getaways at once (approach B, can be added later); other pages.
- Anti-goals: any copy fixed in code; a broken layout when there is no image.

## Approaches
- **A. New section on the Homepage page in WordPress (picked):** fields beside the other homepage sections; one seasonal block.
- B. "Getaways" list content type (like Spa packages): several entries; rejected for now, more to manage for one text.

## Design
- **WordPress** (`schema.json`, `pages.home`): new section `getaways` ("Short Getaways"), inserted after `brand_intro`. Fields: `show` (bool, "Show this section"), `label` (text, l), `heading` (html, l), `subheading` (textarea, l), `paragraphs` (paragraphs, l), `image` (image, optional), `image_alt` (text, l), `show_button` (bool, "Show booking button"), `cta` (text, l), `cta_url` (url; empty = central booking link).
- **Frontend:** new `src/components/sections/ShortGetaways.tsx` (server wrapper + pure view, like the other sections), rendered on the English and Greek homepages between `<BrandIntro />` and `<RoomsShowcase />`. Nothing renders when `show` is off. Without an image: centred text column; with an image: text beside the image (like About). Greek fields fall back to English per field. Booking button only when `show_button` is on; opens in a new tab. Screen-reader name from the a11y page (new label `home.getaways`).
- **Content** (copy corrected: "Getaways", "Kalavryta", "Resort"), entered in cms with **`show` off** so the hotel switches it on after review:
  - EN: label "Short Getaways"; subheading "Winter stays close to two of the most popular ski areas in Greece (Trikala Korinthias and Kalavryta)"; text as supplied; button "Book Now".
  - EL: label "Κοντινές αποδράσεις"; subheading "Χειμερινή διαμονή ανάμεσα σε 2 δημοφιλείς προορισμούς (Τρίκαλα Κορινθίας και Καλάβρυτα)"; text as supplied; button "Κράτηση".

## Builder's calls (marked)
- Heading = the section title ("Short Getaways" / "Κοντινές αποδράσεις"), label above it a short eyebrow ("Winter 2026–27" / "Χειμώνας 2026–27") — editable.
- Background cream (`#faf8f4`) to separate it from About (soft blue) and Rooms (white).
- Booking button shown by default when the section is on; link empty (central booking link).
- No image until the hotel uploads a winter/mountain photo.
