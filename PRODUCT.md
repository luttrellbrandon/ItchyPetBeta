# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pet owners whose dog or cat has a persistent skin, ear or allergy problem. Many arrive after a referral from their regular veterinarian, often on a phone, sometimes worried and after other treatments haven't worked. Their jobs: understand what a veterinary dermatologist does and whether they need one, find the right location and hours, book a visit, request a medication or allergy serum refill, and prepare for the first appointment.

Referring veterinarians are not a target audience for the website (confirmed November 23, 2026).

## Product Purpose

The public website for the Veterinary Dermatology Center (itchypetvet.com). It replaces the current WordPress site page for page, with a responsive layout and clearer navigation. Success means owners can call, get directions, book and request refills quickly on a phone, and can find trustworthy answers in the service pages, FAQs, news and how-to videos.

## Positioning

A dedicated veterinary dermatology practice for skin, ears and allergies, serving Central Florida from its main office in Altamonte Springs and a satellite office in Rockledge. Make no credential claims (such as "board-certified") until the clinic confirms the wording.

## Operating Context

- Appointments are booked through an external provider (GreatPetCare); existing patients call.
- Prescription and allergy serum refills use the site's own request form, which emails the clinic (ADR 0003).
- Medication can also be ordered from an external online pharmacy (Covetrus).
- New patients receive a separate questionnaire by email after booking. The public skin allergy questionnaire is a different form.
- One clinic staff member edits content in Sanity (ADR 0002).

## Capabilities and Constraints

- SvelteKit with TypeScript and DaisyUI; prerendered pages on Cloudflare Pages (ADR 0001).
- Content model, routes and scope are in `docs/PLAN.md`, `docs/ROUTE-MAP.md` and `docs/tickets/`.
- Domain language is in `CONTEXT.md` (patient = the animal; client = the owner).
- Clinical content needs practice review before launch. Some location details conflict in the source and are unresolved (`docs/DISCOVERY.md`).

## Brand Commitments

- Keep the existing clinic name, logo and brand: teal palette, Noto Serif headings and Open Sans body (`docs/BRAND.md`).
- Voice: calm, expert and reassuring, like a specialist explaining things plainly to a worried owner. Warm but clinical; no hype and no pet puns.

## Evidence on Hand

- Captured pages, images and PDFs: `discovery/2026-11-16/`. Archive URL list: `discovery/2026-11-23/archive-urls.json`.
- Real staff group photo, doctor and staff portraits, facility tour photos, before/after patient photos (consent unconfirmed), and six patient handout PDFs.
- Four real client testimonials. Do not invent more testimonials, statistics, credentials or reviews.
- Many news articles and the how-to videos are licensed from LifeLearn.

## Product Principles

1. The owner's next step comes first: call, directions, book and refill are always one tap away on a phone.
2. Reassure through clarity: plain explanations of conditions, tests and what happens at a visit.
3. One source of truth: hours, addresses and phone numbers come from a single record and are never repeated by hand.
4. Honest status: preview forms say they don't send anything, and a booking request is never presented as a confirmed appointment.

## Accessibility & Inclusion

- WCAG 2.2 AA target, mobile first.
- The "Mobile and ARIA" rules in `docs/CODING-STANDARDS.md` apply to every page.
- Owners may be older or stressed: favor readable type sizes, generous tap targets and no time-limited interactions.
- Zoom must stay enabled.
