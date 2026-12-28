# Demfagbs Global Finance website

Marketing site for Demfagbs Global Finance & Co. Ltd, built with Next.js (App Router) and Tailwind CSS. There is no database or backend.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where to change things

| To change | Edit |
|---|---|
| Phone numbers, email, address, hours, social links | `lib/site.js` |
| Loans, documents, FAQs, roadmap, projections | `lib/site.js` |
| Site address used in search and share links | `site.url` in `lib/site.js` |
| Team members and biographies | `lib/team.js` |
| Colors, fonts and animations | `app/globals.css` |
| Photos | `public/images/` (record sources in `CREDITS.md`) |
| Image shown when a link is shared | `app/opengraph-image.jpg` |

## Loan enquiries

The form at `/apply` writes a message and opens WhatsApp with it. The visitor presses send. The site stores nothing.
