# Horizon Creative website

Single-page agency site for [horizoncreative.in](https://horizoncreative.in), built with Next.js (App Router) and Tailwind CSS, hosted on Vercel. Free growth audit requests are saved to MongoDB.

## Edit content
Almost all text lives in `src/lib/site.ts`: contact details, services, audit checklist, process, FAQs and form options.

## Run locally
```bash
npm install
cp .env.example .env.local   # add your MONGODB_URI
npm run dev
```

## Audit requests (MongoDB)
`POST /api/audit` validates the form and inserts into the `audit_requests` collection of the `MONGODB_DB` database (default `horizon_creative`). Each document has name, email, phone, business, website, services, budget, message, `status: "new"` and `createdAt`. View them in MongoDB Atlas → Browse Collections.

If `MONGODB_URI` is missing, the form shows a message asking visitors to email or WhatsApp instead.

## Deploy (Vercel)
1. Project → Settings → General → Framework Preset: **Next.js** (build `next build`, output default).
2. Project → Settings → Environment Variables: add `MONGODB_URI`.
3. In MongoDB Atlas → Network Access, allow `0.0.0.0/0` (Vercel uses changing IPs).
