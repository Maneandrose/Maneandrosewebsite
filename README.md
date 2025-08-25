# Mane & Rose — Next.js Pack (Headless WP)

This pack contains **Next.js App Router** pages, components, and API routes to connect to **WordPress + WPGraphQL** and implement:
- Regional landing pages (`/uk`, `/us`, `/europe`, `/africa`)
- Global roster with filters
- Talent profile pages
- Forms with regional routing (Resend)

## Setup
1. **CMS**
   - WordPress at `cms.maneandrose.com` with plugins:
     - ACF Pro
     - WPGraphQL
     - WPGraphQL ACF
   - Import ACF groups; add sample Talent; assign Region terms.

2. **Frontend (Next.js)**
   - Create Next.js app (App Router) and copy this pack into the repo root.
   - Add env vars from `.env.example`.
   - Deploy to Vercel and set env vars there too.

3. **GraphQL Notes**
   - ACF field names assume camelCase via WPGraphQL ACF (e.g., `mr_headline` → `mrHeadline`). Adjust `lib/wpgraphql.ts` if your schema differs.

4. **Styling**
   - Replace `styles/globals.css` with Tailwind + your brand tokens.

## Email Routing
- Set `RESEND_API_KEY`, `FORMS_FROM_EMAIL`, and region recipient envs (`EMAIL_UK`, `EMAIL_US`, `EMAIL_EU`, `EMAIL_AFRICA`).

## Next Steps
- Hook up homepage and navigation.
- Add credits pages if needed.
- Consider Algolia for advanced search + favorites in Phase 2.