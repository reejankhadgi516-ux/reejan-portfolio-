# Reejan Khadgi portfolio

Next.js 15, TypeScript, Tailwind CSS, Motion, and an embedded Sanity Studio. The Sanity project is connected locally. The website has not been deployed.

## Run locally

```powershell
pnpm install
pnpm dev
pnpm build
```

Open `http://127.0.0.1:3000/`. Port 3001 may be another, older checkout; use the port shown by the server started from this folder.

The routes are `/`, `/about`, `/work`, `/work/[slug]`, `/experience`, `/journal`, `/journal/[slug]`, `/music`, `/contact`, and `/admin`.

## Connect Sanity

The site works with bundled content until a Sanity project is connected. `/admin` shows setup instructions in that state; it is **not** a working editor until the following steps are complete.

1. Create a Sanity project and a public `production` dataset at [sanity.io/manage](https://www.sanity.io/manage).
2. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`. Do not put secrets in variables beginning `NEXT_PUBLIC_`.
3. In the Sanity project's API settings, allow the origin `http://127.0.0.1:3000` with credentials. Add the eventual production origin only when deployment is approved.
4. Restart the dev server. Open `/admin` and sign in with the Sanity account that has editor access. Sanity handles authentication and persistent storage.
5. For the one-time import of existing content, WebP images, and the supplied résumé, create a write token in Sanity, set `SANITY_WRITE_TOKEN` in `.env.local`, run `pnpm sanity:seed`, then remove the token from `.env.local` after import. The token is never used by the public site.

Published Sanity content is queried by the website and revalidated every 30 seconds. Unconfigured Sanity, unavailable API requests, or documents not yet imported fall back to the bundled content in `src/data/portfolio.ts`; the admin setup page does not pretend to save content.

After the initial import, published Sanity documents are the source of truth. Deleting a project in Studio removes it from the public Work page; the bundled copy does not reappear. Draft changes are not shown publicly until published. Public contact and media updates normally appear within 30 seconds without editing code or rebuilding. A Sanity outage still displays the bundled local fallback.

### Everyday editing in Studio

- **Hero photo or introduction:** Open **Site & contact settings**, replace **Hero portrait**, and edit the headline, introduction, or rotating titles. Publish the document.
- **New project:** Open **Projects & case studies**, create a document, give it a title and URL slug, set its organization, category, work filters, role, overview, and optional objective/process, upload a lead image and gallery, then publish. Use **Featured order** to change placement. Enter outcomes only if verified.
- **Writing:** Open **Journal & poetry**, create a title and slug, add an excerpt and body or an external publication URL, then publish. An entry with a body appears at `/journal/<slug>`.
- **Résumé:** Open **Site & contact settings**, replace **Downloadable résumé PDF**, then publish. The contact page uses the published PDF.
- **Contact:** Edit email, phone, location, and verified social URLs in **Site & contact settings**. Turn off **Show phone publicly** to hide the phone link. Check the résumé itself before publishing: a publicly downloadable PDF may still disclose a phone number even when the page hides it.

Studio login and document permissions are managed by Sanity. The local origin, editor login, initial content import, and a publish-to-site update have been verified. The temporary import token was revoked and is not needed for everyday editing.

## Production deployment checklist

The intended host is Vercel and the canonical domain is `https://reejankhadgi.com.np`. The domain must be added to the Vercel project; nameserver settings alone do not deploy the site.

1. In Vercel, create or link a Next.js project from this folder or a Git repository. The repository has no remote yet, so a Vercel CLI deployment is also possible without Git.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID=78wb9u10` and `NEXT_PUBLIC_SANITY_DATASET=production` in the Vercel Production environment before the production build. Do not add a write token; the public site reads published documents without one.
3. In Sanity project API settings, allow the exact origin `https://reejankhadgi.com.np` with credentials, because Studio is embedded at `/admin` on that origin. Keep the local origin for local editing.
4. Attach `reejankhadgi.com.np` to the Vercel project's Production environment. Confirm DNS and HTTPS in Vercel's domain settings, then test the homepage, project pages, résumé download, and authenticated `/admin` editing on the production domain.

Do not publish the site or add the production CORS origin until the final deployment is approved.

## Content and assets

Until Sanity is connected, edit `src/data/portfolio.ts`. The supplied photographs and work samples are in `public/images`. Company websites are shown as context for Reejan's stated design, content, CMS, publishing, and marketing contributions; case studies do not claim full website ownership or unverified results.

`public/Reejan_Khadgi_Resume_Updated.pdf` is an unchanged copy of the supplied PDF. All download links use this file until a replacement PDF is uploaded in Sanity.
