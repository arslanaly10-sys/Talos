# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Technology leaders (CTOs, CISOs, heads of IT and engineering) at enterprises, mid-size companies and government / public-sector bodies in the GCC, North America and Europe/UK. They are evaluating and shortlisting a partner for AI, cloud, software or cybersecurity work, usually comparing several vendors, and need to judge competence and trustworthiness quickly. Secondary audience: engineers and specialists considering a job (Careers page).

## Product Purpose

Talos (formerly Virtual IP) is an enterprise technology services company. The website exists to turn qualified visitors into project enquiries and to build enough trust that they shortlist Talos. Success = a project enquiry through the contact form (sent to HubSpot), supported by credibility signals (certifications, stats, case studies) that make the enquiry likely.

## Positioning

- **Security built into everything:** ISO 27001 and SOC 2 Type II certified; security is part of design, development and deployment, not an add-on.
- **Production AI, not pilots:** AI engineers who ship real systems with measurable business impact.
- **Scale and 24/7 delivery:** 800+ engineers and specialists across 4 global delivery hubs.
- **Regional fit for the GCC:** full Arabic (RTL) site, knowledge of regional regulation, overlapping working hours with GCC, US and EU clients.

The name comes from Talos, the bronze guardian of Greek myth — the first intelligent machine, built to protect.

## Operating Context

Visitors arrive from search, referrals and outbound sales, often on desktop at work, and compare Talos against other consultancies. Enquiries go to HubSpot and are answered by a senior engineer within one business day. Engagement models: dedicated team, offshore development centre, fixed-price project, hybrid delivery.

## Capabilities and Constraints

- Five services, each with its own page: AI Automation, AI & Data, Cloud & DevOps, App Development, Cybersecurity.
- Pages: Home, Services, 5 service pages, Work, Insights, About, Careers, Contact, Legal (privacy, terms, cookies).
- Bilingual: English (`/en`) and Arabic (`/ar`, right-to-left). All copy lives in `src/content/en.ts` and `src/content/ar.ts`; Arabic must mirror the English structure. Arabic needs native-speaker review.
- Stack: Next.js 16 (App Router, Cache Components) + Tailwind CSS 4, deployed on Vercel from `main`.
- Contact form posts to `/api/contact`, which submits to a HubSpot form (needs `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID`).

## Brand Commitments

- Name: **Talos** (Arabic: تالوس). Wordmark set in Unbounded, always Latin "TALOS" even on the Arabic site.
- Personality (user-confirmed): bold & confident, trustworthy & secure, innovative & futuristic, friendly & human.
- Approved direction: layout energy inspired by creative-studio sites (giant wordmark, bold hand-drawn marker scribbles, floating 3D/tech objects), toned for enterprise buyers; light hero with dark sections; medium motion.
- Approved palette "Bronze Guardian": parchment #F6F4EF, ink #0F1115, bronze #B8732E, volt blue #2F5BFF, marker yellow #FFD23F.

## Evidence on Hand

Confirmed real by the owner: 17+ years, 800+ engineers & specialists, 73% client retention, 4 global delivery hubs; ISO 27001, SOC 2 Type II, AWS Advanced Consulting Partner, Microsoft (Digital & App Innovation), Google Cloud Premier Partner ecosystem, Forbes Technology Council member.

Not yet provided — do not fabricate: client logos, case studies, testimonials, contact details (phone, email, offices), delivery-hub cities, careers email, legal policy text, articles for Insights. These appear as `[BRACKETED]` placeholders in the content files.

## Product Principles

1. Earn trust before asking for action: every persuasive claim is backed by a real certification, number or case study.
2. Speak to technical leaders plainly — specific, confident, no buzzwords.
3. Arabic and English are equals: every page, component and interaction works fully in RTL.
4. Security is the through-line in every service, not a separate pitch.
5. The enquiry path is always one click away.

## Accessibility & Inclusion

Bilingual LTR/RTL; respects reduced-motion preferences; WCAG AA contrast and keyboard access expected.
