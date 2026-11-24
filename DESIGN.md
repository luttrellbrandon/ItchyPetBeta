---
name: Veterinary Dermatology Center
description: The Calm Specialist. A quiet, clinical, teal-accented system for a veterinary dermatology practice's public website.
colors:
  action-teal: "#2f7a84"
  brand-teal: "#38a8a5"
  logo-navy: "#234f74"
  ink: "#031424"
  slate: "#405466"
  mist: "#eefbfa"
  mist-deep: "#e0f1ef"
  rule: "#d8eae8"
  rule-strong: "#bdd9d7"
  outline: "#9fb8c1"
  focus-blue: "#0978a6"
  selection: "#cdeceb"
  ember: "#f36c2b"
  white: "#ffffff"
  notice: "#fff8e6"
  notice-border: "#f5d181"
  notice-ink: "#7a4d05"
  error: "#a82b3c"
  success: "#226749"
typography:
  display:
    fontFamily: "Noto Serif, Georgia, serif"
    fontSize: "clamp(2.5rem, 4.4vw, 4.6rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Noto Serif, Georgia, serif"
    fontSize: "clamp(2rem, 3vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  section:
    fontFamily: "Noto Serif, Georgia, serif"
    fontSize: "1.85rem"
    fontWeight: 400
    lineHeight: 1.2
  title:
    fontFamily: "Noto Serif, Georgia, serif"
    fontSize: "1.55rem"
    fontWeight: 400
    lineHeight: 1.2
  subtitle:
    fontFamily: "Noto Serif, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Open Sans, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  lead:
    fontFamily: "Open Sans, Arial, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Open Sans, Arial, sans-serif"
    fontSize: "0.94rem"
    fontWeight: 600
    lineHeight: 1.2
  small:
    fontFamily: "Open Sans, Arial, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  field: "0.4rem"
  card: "0.6rem"
  box: "0.8rem"
  signature: "5rem"
spacing:
  gutter: "1.5rem"
  gutter-phone: "1rem"
  shell: "1200px"
  stack: "1.2rem"
  section: "5.5rem"
  section-phone: "3.5rem"
  tap-target: "44px"
components:
  button-primary:
    backgroundColor: "{colors.action-teal}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.field}"
    height: "3.1rem"
    padding: "0 1.4rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.logo-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.field}"
    height: "3.1rem"
    padding: "0 1.4rem"
  text-link:
    textColor: "{colors.action-teal}"
    typography: "{typography.label}"
    height: "44px"
  text-link-hover:
    textColor: "{colors.logo-navy}"
  contact-strip:
    backgroundColor: "{colors.logo-navy}"
    textColor: "{colors.white}"
    typography: "{typography.small}"
  footer:
    backgroundColor: "{colors.logo-navy}"
    textColor: "{colors.white}"
  location-card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "2rem"
---

# Design System: Veterinary Dermatology Center

The system is documented from the shipped homepage and shell (November 24, 2026). It records the current clinic look so that stage 1 pages can be built. Four alternative homepage concepts are under client review in `design-review/`. If the practice chooses one, rewrite this file, then restyle through the theme tokens in `src/app.css`.

## Overview

**North star: The Calm Specialist.** The site should feel like a dermatologist explaining things plainly to a worried owner: quiet confidence, generous space, nothing shouting. Teal marks what you can do; navy carries the clinic's name and headings; everything else stays white, pale mist and readable ink. Real photographs of the team, the building and patients do the warm work, so the interface itself stays restrained.

Visitors are mostly owners on phones (PRODUCT.md). Every page puts the owner's next step first: book, call, get directions, request a refill.

Anti-references: veterinary template sites with cartoon paw prints, stock-photo heroes, carousels, and popups.

## Colors

### Primary

- **Action Teal** `#2f7a84`: the one solid action color (primary buttons, text links, icons). White on it is 4.96:1.
- **Brand Teal** `#38a8a5`: the recognizable clinic teal, used only for decorative rules and accents. Never put white body text on it (2.87:1).

### Neutral

- **Logo Navy** `#234f74`: headings, the contact strip and the footer. White on it is 8.6:1.
- **Ink** `#031424`: body text.
- **Slate** `#405466`: secondary text on white or mist.
- **Mist** `#eefbfa` and **Mist Deep** `#e0f1ef`: alternate section backgrounds and the hero gradient.
- **Rule** `#d8eae8`, **Rule Strong** `#bdd9d7`, **Outline** `#9fb8c1`: dividers, card borders and outline buttons.
- **Notice** `#fff8e6`, **Notice Border** `#f5d181`, **Notice Ink** `#7a4d05`: the "important" callout only (a warm tint with a leading alert icon). Text inside stays Ink.
- **Ember** `#f36c2b`: legacy accent from the old site. Decorative use only; it fails as text on white (3:1).

### Named Rules

- **One solid action per area.** Each section gets at most one Action Teal filled button; the others are outlined or text links.
- **Text never sits on Brand Teal.** Use Action Teal or Logo Navy behind text.
- **Browser surfaces use the palette.** Selection `#cdeceb`, caret and `accent-color` Action Teal, scrollbar Outline on Mist, focus ring 3 px Focus Blue `#0978a6` with a 5 px offset.

## Typography

Noto Serif (regular and italic, weight 400) is for headings; Open Sans (400/600/700) is for everything else. Both are self-hosted through Fontsource. They are the clinic's existing pairing and a brand commitment, so detector warnings about common fonts don't apply.

### Hierarchy

- **Display** (h1): `clamp(2.5rem, 4.4vw, 4.6rem)`, tracking −0.035em, balanced wrapping. One per page. A second line in italic Action Teal is the hero signature ("A lot more comfort.").
- **Headline** (h2): `clamp(2rem, 3vw, 3rem)`, tracking −0.035em.
- **Section** (h2 inside reading content and "Related"): 1.85rem. Page-level section h2s use Headline.
- **Title** (h3, and list item titles): 1.55rem.
- **Subtitle** (h3 inside reading content): 1.25rem.
- **Body**: 1rem / 1.7, measure 65–75ch on reading pages.
- **Lead**: 1.15rem / 1.8, max 32rem, in Slate.
- **Label**: 0.94rem / 600, for buttons and navigation.
- **Small**: 0.85rem, for notes and captions.

### Named Rules

- **No labels above headings.** Don't put a small uppercase line above a heading; the heading carries the section.
- **Weight 400 for serif headings.** Emphasis comes from size and italic, not bold.

## Layout

- **Shell:** `min(1200px, 100% − 3rem)`; 1rem side gutters at 480 px and below.
- **Section rhythm:** 5.5rem vertical padding (3.5rem on phones). Leave more space above a heading than below it.
- **Mobile first:** single column by default. Two columns from 640 px for paired content (locations, welcome) and three for service lists. The hero and desktop navigation switch at 1024 px.
- **Verify at** 320, 390, 768, 1024 and 1440 px, with no horizontal scroll.
- **Task first:** the homepage hero lists Request a visit, Call, Get directions and Request a refill before the photo. On a 390 px phone, all four sit within the first screen.

### Page templates

- **Content page** (service, What to Expect, About):
  - page header: h1, lead and breadcrumbs
  - one reading column (max 70ch) of body blocks
  - an optional photo, full width or beside the text
  - a closing call to action with one solid action
- **List / archive page** (news, FAQ, videos, services hub):
  - page header, then filters as links or buttons with `aria-pressed`
  - a divided list (top rule, title, summary, link), not a grid of boxes
  - pagination links labelled "Page n", with `aria-current` on the current page
- **Detail page** (article, FAQ, video, bio):
  - breadcrumbs, h1, then metadata (date or credit) in Small Slate
  - a reading column and related links at the end
- **Gallery** (tour, before/after): a responsive image grid, opening a `<dialog>` lightbox. Before/after pairs show visible "Before" and "After" labels.
- **Form** (prescription request, questionnaire):
  - a visible preview notice before the first field, while the form is in preview
  - a step indicator ("Step 2 of 4") on phones
  - one column of fields
  - an error summary at the top

## Elevation & Depth

Flat, tinted layers: no shadows (`--depth: 0`). Hierarchy comes from Mist backgrounds, thin Rule borders, a 2 px Brand Teal top rule on list items, and whitespace. The sticky header separates from content with a 1 px Rule bottom border, not a shadow.

## Shapes

- 0.4rem radius for buttons and fields, 0.6rem for cards, 0.8rem for photos and boxes.
- **Signature corner:** the hero photo has a 5rem top-left radius and 0.8rem elsewhere. Use it once per page at most, on the lead photo.
- Borders are 1 px Rule. Outline buttons use Outline `#9fb8c1`.

## Components

### Buttons

- **Primary:** Action Teal background, white label, 3.1rem tall, 0.4rem radius, with an optional leading 20 px Lucide icon.
- **Outline:** transparent background, Logo Navy label, Outline border.
- Every button is at least 44 px tall, and phones show them full width in task lists. A button's label names its action.

### Text links

Action Teal, weight 600, underlined (0.25em offset), Navy on hover. Standalone links are `inline-flex` with a 44 px minimum height. Generic labels such as "Learn more" get visually hidden context (`sr-only` "about allergy testing").

### Cards / containers

Use cards only for discrete records that need a boundary, such as location cards. Service and article collections are divided lists with a Brand Teal top rule. Don't use grids of same-size icon-and-heading cards, and never nest cards.

### Navigation

- **Contact strip:** Logo Navy with a call link. It sits inside the `<header>` landmark and is sticky with the header.
- **Main nav:** `#primary-navigation`, `aria-label="Main navigation"`. On phones and tablets it's a menu toggle with a Lucide Menu/X icon, `aria-expanded` and `aria-controls`; Escape closes it and focus returns to the toggle. On desktop (1024 px and up) it's an inline row with one primary "Request a visit" button. T-010 adds dropdown sections that open on click and by keyboard.
- **Resource links** (pharmacy, handouts, first visit) are a `nav` with `aria-label="Resources for pet owners"`: a Lucide icon, a bold title and a Small description.

### Icons

Lucide (`@lucide/svelte`) only, at 16 px in strips, 20 px in buttons and 28 px in resource links, in Action Teal or inheriting the text color, always `aria-hidden` next to visible text. Never use text glyphs or emoji as icons.

### Footer

Logo Navy with white text. Headings use `.footer-heading`; don't use DaisyUI's `footer-title` class, which fades the text below contrast. Links are 44 px tall.

## Do's and Don'ts

### Do

- Put book, call, directions and refill within one tap on every phone layout.
- Use the clinic's real photos with specific alt text, and lazy-load below the fold.
- Keep one solid action per area and outline the rest.
- Take hours, addresses and phone numbers from the location records, never type them by hand.
- Check axe, keyboard-only use and a 320 px layout on every new page type.

### Don't

- Don't put small labels above headings, use section numbers, or build grids of same-size icon cards.
- Don't use gradient text, glass effects, colored side bars on boxes, hard offset shadows or decorative shadows.
- Don't use text glyphs or emoji as icons.
- Don't use popups for promotions; banners go inline (T-013).
- Don't put white text on Brand Teal, or use Ember for text.
- Don't make claims the practice hasn't confirmed, such as "board-certified".
