# Spa Packages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A WordPress-managed "Spa packages" section on `/spa` and `/el/spa`, with the first package (Althea Weekend Spa Getaway) created as a draft.

**Architecture:** New schema-driven post type `althea_spa_package` (plugin reads `schema.json`); Spa page template gains a `packages` section (label + heading). `SpaPage.tsx` renders a new `SpaPackages` server component after the Spa Menu, fed by `getItems('althea_spa_package')` (tagged cache → instant revalidation, outage fallback via `content.json`).

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind v4, WordPress mu-plugin (PHP), vitest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-03-spa-packages-design.md`

## Global Constraints
- Every visible / screen-reader string comes from WordPress (no copy in code); Greek falls back to English per field via `tr()` (`src/lib/wp/api.ts`).
- Empty `booking_url` → central `settings.booking_url`; booking links open in a new tab (`target="_blank" rel="noopener noreferrer"`).
- Packages appear only on the Spa page (not Offers, not the pop-up).
- Section hidden when no package is published.
- Visual language copies the Offers page block (`OffersPage.tsx`): gold eyebrow-free text column, `GoldLine`, includes list with gold `—`, gold primary button, note under a `border-[#e8e4dd]` rule, 4:5 image; image side alternates per package. Section background `#faf8f4`.
- First package is created in cms with status **draft**; massage wording "relaxing" in both languages.
- `schema.json` keeps its hand formatting: insert lines, never re-serialize the file.

## Review Focus
- Package with an empty "includes" list → no list heading, no empty `<ul>`.
- Greek field left empty → English text shown (not a blank).
- Package without an image → text column renders full width, no broken `<Image>`.
- Title containing `&` / `<em>` (stored as `&amp;`) → rendered via `Rich`, shows `&` and italics.
- Package `booking_url` set → that link is used instead of the central one.

---

### Task 1: Content model (schema, fallback, types)

**Files:**
- Modify: `wordpress/mu-plugins/althea-cms/schema.json` (new post type after `althea_offer`; `pages.spa.sections` gets `packages` after `menu`; `pages.a11y` section `pages` gets field `spa_packages`)
- Modify: `src/lib/wp/fallback/content.json` (`items.althea_spa_package: []`; `pages.spa.sections.packages`; `pages.a11y.sections.pages.spa_packages`)
- Regenerate: `src/lib/wp/schema-types.ts` (`npm run cms:types`)

**Interfaces:**
- Produces: item type `althea_spa_package` with fields `title` (html, l), `body` (textarea, l), `includes_label` (text, l), `includes` (lines, l), `note_title` (text, l), `note_text` (textarea, l), `cta_label` (text, l), `booking_url` (url), `image_alt` (text, l); `supports: ["title","thumbnail","page-attributes"]`, `restBase: "althea-spa-packages"`, label "Spa packages", singular "Spa package". Page section `spa.packages` = `{ label: {en,el}, heading: {en,el} (html) }`. Label `a11y.pages.spa_packages` (en "Spa packages", el "Πακέτα Spa").
- Seed values: `spa.packages.label` = en "Spa Packages" / el "Πακέτα Spa"; `heading` = en "Ocean Spa <em>Packages</em>" / el "Πακέτα <em>Ocean Spa</em>".

- [ ] **Step 1:** Insert the schema lines and fallback values above (fallback `items.althea_spa_package` empty array).
- [ ] **Step 2:** Run `npm run cms:types && npx tsx scripts/content/validate.ts` — Expected: `content.json matches schema.json`; `schema-types.ts` contains `althea_spa_package`.
- [ ] **Step 3:** Run `wordpress/tests/run-local.sh <scratch dir>` — Expected: exit 0, all checks PASS (post type registers).
- [ ] **Step 4:** Commit `feat(spa): spa package content type and Spa page section fields`.

### Task 2: SpaPackages section on the Spa page

**Files:**
- Create: `src/components/sections/SpaPackages.tsx`
- Modify: `src/components/pages/SpaPage.tsx` (render after the Spa Menu section, before Oceanis Philosophy)
- Test: `tests/int/spa-packages.int.spec.tsx`

**Interfaces:**
- Consumes: Task 1 types (`Item<'althea_spa_package'>`, `SpaPage['packages']`), `tr`, `src`, `splitLines`, `Rich`, `GoldLine`, `SectionLabel`, `ScrollReveal`.
- Produces: `SpaPackagesView({ locale, label, heading, ariaLabel, bookingUrl, packages }: { locale: Locale; label: string; heading: string; ariaLabel: string; bookingUrl: string; packages: Item<'althea_spa_package'>[] })` (pure, testable, exported from `SpaPackages.tsx`) and server wrapper `SpaPackages({ locale })` that loads `getPage('spa')`, `getItems('althea_spa_package')`, `getSettings()`, `getLabels('pages', locale)` and renders the view.

- [ ] **Step 1: Write failing tests** in `tests/int/spa-packages.int.spec.tsx` (mock `next/image` to `<img>`, `ScrollReveal` passthrough):
  - `renders title, intro, includes list and Book Now with the package link` — package with `booking_url: 'https://x.example/spa'` → link href `https://x.example/spa`, `target="_blank"`, 6 `<li>`.
  - `falls back to the central booking link` — empty `booking_url` → href equals `bookingUrl` prop.
  - `uses English when a Greek field is empty` — locale `el`, `body.el: ''` → English body shown.
  - `omits the list when includes is empty` — no `<ul>`, no includes label.
  - `renders nothing when there are no packages` — `container.firstChild` is null.
  - `decodes &amp; in the title` — title `Weekend &amp; Spa` shows `Weekend & Spa`.
- [ ] **Step 2:** Run `npm run test:int` — Expected: the new spec FAILS (module not found).
- [ ] **Step 3:** Implement `SpaPackagesView` / `SpaPackages` per Global Constraints (alternate image side with `i % 2`; no image → single column); add `<SpaPackages locale={locale} />` to `SpaPage.tsx`.
- [ ] **Step 4:** Run `npm run test:int && npx tsc --noEmit && npm run lint` — Expected: all tests PASS, 0 type errors, 0 lint errors.
- [ ] **Step 5:** Commit `feat(spa): spa packages section on the Spa page`.

### Task 3: cms setup, first package as draft, publish code

**Files:** none in repo except `src/lib/wp/fallback/content.json` if refreshed.

- [ ] **Step 1:** `npm run cms:deploy-plugin -- althea-cms/schema.json`; confirm `/althea/v1/schema` lists `althea_spa_package`.
- [ ] **Step 2:** `npm run cms:verify` — confirm only the new spa/a11y fields differ; then `npm run cms:migrate -- --only=pages` and re-verify → `matches exactly` (pull-fallback first if other client edits show up).
- [ ] **Step 3:** Create the package via REST as **draft** (`/wp/v2/althea-spa-packages`, title "Althea Weekend Spa Getaway", Ocean Spa image), copy EN/EL with typos fixed and "relaxing massage"; confirm `/althea/v1/items/althea_spa_package` returns `[]` (not public).
- [ ] **Step 4:** `npm run build` (0 "serving fallback"), `npx tsx scripts/content/check-cache-tags.ts` → all pages tagged.
- [ ] **Step 5:** Push `main` (fast-forward); after deploy, `/spa` and `/el/spa` return 200 and show no packages section until the draft is published.
