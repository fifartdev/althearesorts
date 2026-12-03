# Spa packages on the Spa page — design

**Date:** 2026-12-03 · **Size:** small change

## Intent
Promote Ocean Spa packages (first: *Althea Weekend Spa Getaway*) on the Spa page, in English and Greek, each with a Book Now button. Managed by the hotel in WordPress so more packages can be added without a developer.

## Goals / non-goals
- Goals: a "Spa packages" section on `/spa` and `/el/spa`; packages added, edited, reordered and unpublished from wp-admin; changes live within seconds like all other content.
- Non-goals: packages do **not** appear on the Offers page or in the offer pop-up (decided).
- Anti-goals: spa-package options mixed into Offers; anything on the page fixed in code.

## Approaches
- **A. New "Spa packages" content type (picked).** Own list under Althea; the Spa page shows all published packages in Order. Clean for editors, scales to many packages.
- B. Reuse Offers with a "show on" choice: rejected, mixes Offers-only options (pop-up) into spa packages, easy to publish to the wrong page.
- C. Fixed fields on the Spa page: rejected, limited to a fixed number of packages.

## Design
- **WordPress** (`schema.json`): new post type `althea_spa_package` ("Spa packages"), supports title, image, order. Fields (EN/EL unless noted): `title` (html, e.g. with *italic* second line), `body` (intro), `includes_label`, `includes` (one per line), `note_title`, `note_text`, `cta_label`, `booking_url` (single; empty = central booking link), `image_alt`.
- **Spa page template** (`pages.spa`): new section `packages` with `label` and `heading` (EN/EL), shown above the packages.
- **Frontend** (`SpaPage.tsx`): new section after the Spa Menu, before Oceanis Philosophy; hidden when there are no published packages. Each package is laid out like an offer on the Offers page: text column (title, gold rule, intro, "includes" list with gold dashes, Book Now button, optional note) beside a 4:5 image; image side alternates per package. Uses the existing data layer (`getItems('althea_spa_package')`, tagged cache, instant revalidation, outage fallback) and screen-reader label from the a11y page.
- **Content:** the first package is created in cms **as a draft** for approval (typos corrected: "Getaway", "heated", "jacuzzi"); image: an Ocean Spa photo from the media library (changeable).

## Builder's calls (marked)
- Section placement after the Spa Menu; background cream (`#faf8f4`) to alternate with neighbours.
- Section heading proposal: EN "Spa Packages" / *Ocean Spa Packages*; EL "Πακέτα Spa" / *Πακέτα Ocean Spa*.
- Book Now label: EN "Book Now" / EL "Κράτηση".

## Decided (client, 2026-12-03)
- Massage wording: **relaxing massage** in both languages ("One 45-minute relaxing massage per person per night").
- Booking link: empty for now, so the button uses the central booking link; a package-specific link can be entered later in the package's "Booking link" field.
