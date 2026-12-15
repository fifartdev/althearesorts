# Short Getaways Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A switchable "Short Getaways / Κοντινές αποδράσεις" section on the EN and EL homepages, between About and Rooms, fully managed in WordPress.

**Architecture:** New `home.getaways` section in the schema-driven page template (`schema.json`); a server wrapper `ShortGetaways` + pure `ShortGetawaysView` (same split as `SpaPackages`/`SpaPackagesView`), fed by `getPage('home')`, rendered on both homepages after `<BrandIntro />`.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind v4, WordPress mu-plugin, vitest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-15-short-getaways-design.md`

## Global Constraints
- All visible and screen-reader text from WordPress; Greek → English per field via `tr()` from `src/lib/wp/text.ts`.
- Section renders nothing when `show` is false. Button only when `show_button` is true; `href = cta_url || settings.booking_url`; `target="_blank" rel="noopener noreferrer"`.
- Layout: 0 images → centred text column; 1 image → text beside a 4:5 image; 2 images → second image smaller, layered over the main image's corner exactly as in `src/components/sections/BrandIntro.tsx`. Background `#faf8f4`.
- Content enters cms with `show` **off**; `cta_url` = `https://althearesort.reserve-online.net/`; no em/en dashes in copy (client style, AGENT.md).
- `schema.json` hand formatting kept (insert lines only).

## Review Focus
- `show` on but every text field empty in Greek → English shown, not a blank section.
- Only `image2` set (no `image`) → treated as one image (no empty frame).
- `show_button` on with empty `cta` label → button not rendered (no empty gold box).
- Heading with `&amp;` / `<em>` → rendered via `Rich`.
- Paragraphs separated by blank lines → separate `<p>` (via `splitParagraphs`).

---

### Task 1: Content model, copy and photo

**Files:**
- Modify: `wordpress/mu-plugins/althea-cms/schema.json` (`pages.home.sections`: new `getaways` after `brand_intro`; `pages.a11y` section `home`: field `getaways`)
- Modify: `src/lib/wp/fallback/content.json`; regenerate `src/lib/wp/schema-types.ts`
- Create: `public/images/getaways/kalavryta.jpg` (client photo, longest side 2400px, `sips -Z 2400`)

**Interfaces:**
- Produces `HomePage['getaways']`: `show: boolean`, `label`, `heading` (html), `subheading` (textarea), `paragraphs` (paragraphs), `image: Media | null`, `image_alt`, `image2: Media | null`, `image2_alt`, `show_button: boolean`, `cta`, `cta_url: string`; label `a11y.home.getaways` (en "Short getaways", el "Κοντινές αποδράσεις").
- Seed copy (EN / EL): label "Winter 2026/27" / "Χειμώνας 2026/27"; heading "Short <em>Getaways</em>" / "Κοντινές <em>αποδράσεις</em>"; subheading and paragraphs = the client's text with typos fixed ("Kalavryta", "Resort"); cta "Book Now" / "Κράτηση"; image `/images/getaways/kalavryta.jpg`, alt "Snow-covered fir forest in the mountains near Kalavryta" / "Χιονισμένο ελατοδάσος στα βουνά κοντά στα Καλάβρυτα"; image2 null; show false; show_button true.

- [ ] **Step 1:** Insert schema lines, seed `content.json`, add the resized photo.
- [ ] **Step 2:** `npm run cms:types && npx tsx scripts/content/validate.ts` — Expected: `content.json matches schema.json`.
- [ ] **Step 3:** `wordpress/tests/run-local.sh <scratch>` — Expected: exit 0.
- [ ] **Step 4:** Commit `feat(home): short getaways section fields, copy and photo`.

### Task 2: ShortGetaways section on both homepages

**Files:**
- Create: `src/components/sections/ShortGetawaysView.tsx`, `src/components/sections/ShortGetaways.tsx`
- Modify: `src/app/(frontend)/page.tsx`, `src/app/(frontend-el)/el/page.tsx` (after `<BrandIntro … />`)
- Test: `tests/int/short-getaways.int.spec.tsx`

**Interfaces:**
- Consumes: Task 1 `HomePage['getaways']`, `Locale`.
- Produces: `ShortGetawaysView({ locale, c, ariaLabel, bookingUrl }: { locale: Locale; c: HomePage['getaways']; ariaLabel: string; bookingUrl: string })` and `ShortGetaways({ locale = 'en' }: { locale?: Locale })` (loads `getPage('home')`, `getSettings()`, `getLabels('home', locale)`).

- [ ] **Step 1: Write failing tests** (mock `next/image`, `ScrollReveal` passthrough as in `spa-packages.int.spec.tsx`):
  - `renders nothing when show is off`
  - `renders label, heading, subheading and two paragraphs`
  - `button uses cta_url and opens in a new tab` / `falls back to the central booking link when cta_url is empty`
  - `hides the button when show_button is off` and `when the cta label is empty`
  - `uses English when Greek fields are empty`
  - `no image → no <img>`; `one image → one <img>`; `two images → two <img>`; `only image2 → one <img>`
- [ ] **Step 2:** `npm run test:int` — Expected: new spec FAILS (module not found).
- [ ] **Step 3:** Implement the view + wrapper per Global Constraints; add `<ShortGetaways locale=… />` to both homepages after `<BrandIntro />`.
- [ ] **Step 4:** `npm run test:int && npx tsc --noEmit && npm run lint` — Expected: all PASS, 0 errors.
- [ ] **Step 5:** Commit `feat(home): short getaways section between About and Rooms`.

### Task 3: cms content, build, publish

- [ ] **Step 1:** `npm run cms:deploy-plugin -- althea-cms/schema.json`; `npm run cms:verify`. If differences other than `home.getaways` / `a11y.home.getaways` appear (client edits), `npm run cms:pull-fallback` then re-apply the Task 1 seeds.
- [ ] **Step 2:** `npm run cms:migrate -- --only=pages --dry-run` (expect home + a11y, and the photo as 1 new media) then without `--dry-run`; `npm run cms:verify` → `matches exactly`.
- [ ] **Step 3:** `npm run build` (0 "serving fallback") and `npx tsx scripts/content/check-cache-tags.ts`.
- [ ] **Step 4:** Fast-forward `main`, push; after deploy `/` and `/el` return 200 and contain no getaways section (switch off).
