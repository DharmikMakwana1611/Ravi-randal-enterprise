# Vantech Power Press — Website

A production-ready Next.js (App Router, JavaScript) website for a pneumatic
power press machine manufacturer. Built with Tailwind CSS, Motion, and
Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
```

> **Note on fonts:** the site uses `next/font/google` (Manrope, Inter,
> JetBrains Mono). This requires internet access to `fonts.googleapis.com`
> at build time — normal for any Next.js project, but it means the build
> will fail in fully offline/sandboxed environments. It will build and run
> normally on your machine, CI, or hosting provider (Vercel, etc).

## Before you launch — replace these placeholders

This is a complete, working site, but the following content is placeholder
and must be replaced before publishing:

1. **Company details** — `src/lib/site-config.js`
   Company name, address, phone, email, WhatsApp number, Google Maps link,
   business hours, and social links.

2. **Trust metrics** — `src/lib/site-config.js` (`metrics` array)
   Years of experience, machines delivered, etc. are set to `null` on
   purpose so nothing is fabricated — add real numbers when confirmed, or
   leave `null` to hide that stat.

3. **Product data** — `src/data/products.js`
   Verify every machine, capacity range, spec and feature actually matches
   what your company manufactures before publishing.

4. **Testimonials** — `src/data/testimonials.js`
   Currently placeholder quotes, clearly marked. Replace with real client
   feedback (with permission) before launch.

5. **Photography** — `public/images/**`
   Every image is a generated placeholder labeled "REPLACE WITH REAL
   PHOTOGRAPHY" in the site's own color palette, sized correctly for its
   slot. Swap in real machine and facility photography using the *same
   filenames* and the layout will not need any changes. A regeneration
   script is included at `scripts/gen-placeholders.py` if you need to
   resize or add more placeholders in the meantime.

6. **Favicon** — `src/app/favicon.ico`
   Currently a simple placeholder mark. Replace with a real logo mark.

7. **Certifications / awards / client logos**
   Intentionally not included anywhere, since none were confirmed. Add a
   trust-signals section once you have real certifications to show.

8. **Legal pages** — `src/app/privacy-policy` and
   `src/app/terms-and-conditions`
   Placeholder text only — replace with your actual policies.

9. **Domain** — `src/lib/site-config.js` (`url` field)
   Update to your real domain; this feeds canonical URLs, Open Graph tags,
   the sitemap and structured data.

## Project structure

```
src/
├── app/                  # Routes (App Router)
│   ├── page.jsx          # Homepage
│   ├── about/
│   ├── products/
│   │   └── [slug]/       # Dynamic product detail pages
│   ├── applications/
│   ├── industries/
│   ├── infrastructure/
│   ├── resources/
│   │   └── [slug]/       # Dynamic article pages
│   ├── contact/
│   ├── sitemap.js
│   └── robots.js
│
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── hero/
│   ├── sections/         # Homepage sections
│   ├── products/         # Product card, grid, spec table
│   ├── applications/
│   ├── industries/
│   ├── forms/             # Contact form
│   ├── seo/               # JSON-LD injector
│   └── ui/                 # Button, Container, SectionHeading, Reveal, etc.
│
├── data/                  # All editable content — products, applications,
│                           # industries, FAQs, testimonials, process steps,
│                           # resources/blog, SEO keywords
│
└── lib/
    ├── site-config.js     # Central company configuration
    ├── seo.js             # Metadata helper
    ├── structuredData.js  # JSON-LD generators
    └── utils.js
```

## Design system

- **Colors, type and layout follow the brief exactly** — navy/steel-blue
  primary palette with a sparing copper accent, Manrope for headings, Inter
  for body text, JetBrains Mono for technical/spec labels.
- **Signature visual motif:** a technical corner-bracket frame (`.spec-frame`
  in `globals.css`) on hero and gallery imagery, echoing engineering-drawing
  viewport marks — used sparingly, not on every image.
- Motion is scroll-triggered fade-ups via Motion (`motion/react`), respecting
  `prefers-reduced-motion`.

## Contact form

`src/components/forms/contact-form.jsx` is a fully client-validated form.
It currently simulates submission — wire the `handleSubmit` function up to
your email service, CRM, or form endpoint of choice before launch.

## Content data — editing

All copy that could change (products, applications, industries, FAQs,
process steps, testimonials, blog articles) lives in `src/data/*.js` as
plain arrays/objects — no CMS required, but structured so migrating to one
later is straightforward.
