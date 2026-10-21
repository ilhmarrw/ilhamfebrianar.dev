# ilhamfebrianar.dev — plan

Portfolio for Ilham Febrian Arwansyah. Decisions locked 2026-10-17.

## Rules
- No link to the `aruwansha` handle anywhere: no GitHub link, no photo.
- Generic names everywhere (URL, titles, text). Real app names only via the Google Play link.
- Prototypes use real screenshots with demo data only. No company code.
- Recordings from demo account, fake data only.
- Bilingual: EN at `/`, ID at `/id/`. Every string lives in `src/i18n.ts`.

## Content
- Hero: "Software Engineer" + "I don't stop at one platform. I ship the whole product."
- Case studies: retail-pos (Beepos Mobile), restaurant-pos (Bee Resto), business-dashboard (BeeCloud Dashboard).
  Each: scroll-driven phone mockup + Figma-style clickable prototype from real screenshots (demo data).
- Also worked on: Beepos Free, Sales Order Mobile, Stok Opname.
- No personal projects until Digital Library and runner-track are finished.
- Contact: email, LinkedIn, WhatsApp (`wa.me`, number not printed).

## Stack
Astro + React islands, Tailwind v4, Motion. Apple-style product page, auto light/dark. Cookieless analytics.

## Phases
1. Foundation: i18n, layout, home (hero, cards "coming soon", about, contact) — done
2. Retail POS case study + prototype — done with real screens (demo account). Needs Play Store link check, then go live
3. Restaurant POS case study + demo — done: tablet frame, 4 features, 11-screen prototype (stops at payment, no real transaction). Needs Play Store link check.
4. Business Dashboard case study + demo — done: 4 features, 10-screen prototype, email blurred. Needs Play Store link check.
5. Recordings, SEO polish, analytics, take down `aruwansha.github.io`, update LinkedIn link

## Open
- Hosting + analytics provider (decide before go-live)
- Buy domain (Cloudflare / Porkbun, WHOIS privacy)
- Fill LinkedIn URL + WhatsApp number in `src/i18n.ts`
- Split home "Work" into two sections: Work (the 3 company apps) and Personal projects (own builds, e.g. this site). Keeps company work and own work clearly apart.
- Visual design overhaul after all case studies: current look is generic. Collect 2-3 reference sites, explore in Claude Design, then reskin (keep structure, i18n, content).
