# Majour Bey | Cornerstone First Mortgage – Website

Next.js 16 (App Router) + Tailwind CSS v4 site for Majour Bey, Experienced Loan Officer at Cornerstone First Mortgage.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| What | Where |
| --- | --- |
| All client details (name, phone, email, NMLS, address, social links, logo, headshot, application URL, About copy, disclaimer) | `app/data/site-config.ts` |
| Brand colors (Cornerstone navy), fonts and animation keyframes | `app/globals.css` (`brand` #0B3A6E, `brand-2` #0F4C8A) |
| Home page (imports each section) | `app/page.tsx` |
| Page sections, one per file | `app/components/*.tsx` |
| Reusable pieces (buttons, cards, headings, reveal animations, social links, logo, portrait, disclaimer) | `app/components/shared/` |
| Message Me form (client) | `app/components/contact.tsx` |
| Message Me email delivery (server) | `app/api/contact/route.ts` |
| Shared form validation | `lib/contact-validation.ts` |
| Loan program content | `app/data/loanPrograms.ts` |
| Calculator configuration | `app/data/tools-data.ts` |
| Site-wide SEO / Open Graph / structured data | `app/layout.tsx` |

## Environment variables

See `.env.example`.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side key for sending Message Me submissions through Resend |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |
| `CONTACT_TO_EMAIL` | Optional recipient override (defaults to majour@cfmtg.com) |
| `NEXT_PUBLIC_SITE_URL` | Public URL for canonical / Open Graph links |
| `NEXT_PUBLIC_APPLICATION_URL` | Majour's secure online application URL (not supplied yet) |

Until `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are set, the form shows an
error with Majour's direct email and phone instead of claiming success.

Until `NEXT_PUBLIC_APPLICATION_URL` is set, "Get Started" buttons go to the
Message Me form. Once it is set, they become "Apply Online" and open the
application.

## Logo and headshot

Both load from cfmtg.com (allowed in `next.config.ts`):

- Logo: `2022A_CFM_Logo_WHITE.png`. It is white, so it is only placed on the navy brand backgrounds.
- Headshot: Majour Bey's photo from the Cornerstone First Mortgage Parsippany team page.

To host them locally, save the files in `public/img/` and update `logo.src` and
`headshot` in `app/data/site-config.ts`. Setting `headshot` to `null` shows a
clean "MB" placeholder.

## Animations

Animations are CSS-only: scroll reveals use a small `IntersectionObserver`
component (`shared/Reveal.tsx`), headings use `shared/TextReveal.tsx`, and
keyframes are defined in `globals.css`. Everything is disabled automatically
for visitors who set "reduce motion".
