# Talos — website

Bilingual (English / Arabic, RTL) marketing site for **Talos** — AI, cloud & cybersecurity engineering.
Built with Next.js 16 (App Router, Cache Components) and Tailwind CSS 4.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000  → redirects to /en or /ar
```

## Structure

| Path | What |
|---|---|
| `src/content/en.ts`, `src/content/ar.ts` | **All site copy.** Edit text here. Arabic must keep the same shape as English. |
| `src/app/[lang]/…` | Pages: home, services (+5 service pages), work, insights, about, careers, contact, legal |
| `src/components/` | Hero, header, footer, scribbles, section blocks, contact form |
| `src/app/api/contact/route.ts` | Sends contact-form submissions to HubSpot |
| `src/proxy.ts` | Redirects `/` to `/en` or `/ar` from the browser language |
| `src/app/globals.css` | Brand colours (Palette A "Bronze Guardian"), fonts, animations |

## Placeholders to replace before launch

Search the content files for `[` — every placeholder is in square brackets:
email, phone, offices, delivery-hub cities, careers email, case studies, client logos, legal policy text.

## HubSpot contact form

1. In HubSpot → Marketing → Forms, create a form with fields: `firstname`, `lastname`, `email`, `company`, `phone`, `message`.
2. Copy the **Portal ID** and **Form GUID** (from the form's embed code).
3. Set them as environment variables (locally in `.env.local`, and in Vercel → Project → Settings → Environment Variables):

```
HUBSPOT_PORTAL_ID=12345678
HUBSPOT_FORM_GUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

Without them the form shows an error message and the API returns 503.

## Deploy

Import the GitHub repo in Vercel (framework: Next.js, no extra settings), add the two HubSpot variables, deploy.
