# Sristi Kundu — Portfolio

A static-first engineering portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Motion for React, Zod, and Resend.

## Local development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SITE_URL`.
4. Add Resend values if the contact form should send email.
5. Run `npm run dev`.

The form always exposes a direct email fallback when email delivery is not configured.

## Quality checks

- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `npm run quality`

## Content

Profile, experience, and project facts live in `content/`. Project screenshots are first-party files in `public/images/projects`.

Professional metrics and claims should only be added when they can be verified. Long-form project content can move to MDX when additional case-study material is available.

## Deployment

Deploy to Vercel and set:

- `NEXT_PUBLIC_SITE_URL`
- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`

Update the custom domain before launch so canonical URLs, the sitemap, and structured data use the final origin.
