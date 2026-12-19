# Horizon Creative website

Single-page, animated agency site for [horizoncreative.in](https://horizoncreative.in), built with Next.js (App Router), Tailwind CSS and Motion, hosted on Vercel. No database: every call to action opens WhatsApp or email.

## Edit content
Almost all text lives in `src/lib/site.ts`: contact details, WhatsApp message, services, industries, audit checklist, process and FAQs.

## Run locally
```bash
npm install
npm run dev
```

## Deploy
Pushes to `main` deploy to production on Vercel; other branches get preview URLs. `vercel.json` pins the Next.js build settings.
