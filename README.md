# Reejan Khadgi portfolio

Next.js 15, TypeScript, Tailwind CSS, Motion, and an embedded Sanity Studio. The portfolio is deployed on Vercel and connected to the existing Sanity project.

Website: https://reejankhadgi.com.np

Editor: https://reejankhadgi.com.np/admin

Source: https://github.com/reejankhadgi516-ux/reejan-portfolio- (production branch: `main`).

## Run locally

```powershell
pnpm install
pnpm dev
pnpm build
```

Open `http://127.0.0.1:3000/`. Port 3001 may be another, older checkout; use the port shown by the server started from this folder.

The routes are `/`, `/about`, `/work`, `/work/[slug]`, `/experience`, `/journal`, `/journal/[slug]`, `/music`, `/contact`, and `/admin`.

## Sanity configuration

The existing Sanity project is **78wb9u10**, dataset **production**. The initial content import is complete. Do not create another project or a new import token.

For a new local checkout:

1. Use Node.js 22.x and install the dependencies.
2. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SANITY_PROJECT_ID=78wb9u10` and `NEXT_PUBLIC_SANITY_DATASET=production`.
3. Start the server at `http://127.0.0.1:3000`, open `/admin`, and sign in with the Sanity account that has editor access.

The local origin and the exact production origins `https://reejankhadgi.com.np` and `https://reejan-portfolio-delta.vercel.app` are allowed with credentials for embedded Studio login. No write token is required by the website or everyday editing.

The Studio **Import projects** tool can prepare supplied media as drafts using the signed-in editor session. Review and publish the prepared documents; it reuses existing documents and image assets.

Published Sanity content is queried by the website and revalidated every 30 seconds. Unconfigured Sanity, unavailable API requests, or documents not yet imported fall back to the bundled content in `src/data/portfolio.ts`; the admin setup page does not pretend to save content.

After the initial import, published Sanity documents are the source of truth. Deleting a project in Studio removes it from the public Work page; the bundled copy does not reappear. Draft changes are not shown publicly until published. Public contact and media updates normally appear within 30 seconds without editing code or rebuilding. A Sanity outage still displays the bundled local fallback.

### Everyday editing in Studio

- **Hero photo or introduction:** Open **Site, photos & contact**, replace **Homepage portrait**, and edit the headline, introduction, or rotating titles. Publish the document.
- **New project:** Open **Work samples & case studies**, create a document, give it a title and URL slug, set its organization, category, work filters, role, overview, and optional objective/process, upload a lead image and gallery, then publish. Use **Work page order** to change placement. Enter outcomes only if verified.
- **Writing:** Open **Writing & poetry**, create a title and slug, add an excerpt and body or an external publication URL, then publish. An entry with a body appears at `/journal/<slug>`.
- **Résumé:** Open **Site, photos & contact**, replace **Downloadable résumé PDF**, then publish. The contact page uses the published PDF.
- **Contact:** Edit email, phone, location, and verified social URLs in **Site, photos & contact**. Turn off **Show phone on the website** to hide the phone link. Check the résumé itself before publishing: a publicly downloadable PDF may still disclose a phone number even when the page hides it.

Studio login and document permissions are managed by Sanity. The local and production origins, authenticated editor login, initial content import, and published content on the live website have been verified. The temporary import token was revoked and is not needed for everyday editing.

## Production deployment

The Vercel project `reejan-portfolio` is connected to `reejankhadgi516-ux/reejan-portfolio-`. Push website code changes to `main` to trigger a production deployment. Check the deployment result in Vercel before assuming a new commit is live.

The canonical domain is `https://reejankhadgi.com.np`. DNS and HTTPS are active. The secondary Vercel address is `https://reejan-portfolio-delta.vercel.app`.

Production settings:

- Framework: Next.js, with the repository root as the project directory.
- Node.js: 22.x, matching `package.json`.
- `NEXT_PUBLIC_SANITY_PROJECT_ID=78wb9u10`.
- `NEXT_PUBLIC_SANITY_DATASET=production`.
- No Sanity write token in hosting variables or source control.

Content changes are different from code changes: choose **Publish** in Sanity Studio and allow approximately 30 seconds for the public website to refresh. A code deployment is not required for routine content or image edits.

The homepage selection is curated in `homeWorkSelection` in `src/data/portfolio.ts`. Sanity's **Work page order** controls the Work collection; it does not replace that homepage selection.

## Content and assets

Until Sanity is connected, edit `src/data/portfolio.ts`. The supplied photographs and work samples are in `public/images`. Company websites are shown as context for Reejan's stated design, content, CMS, publishing, and marketing contributions; case studies do not claim full website ownership or unverified results.

`public/Reejan_Khadgi_Resume_Updated.pdf` is an unchanged copy of the supplied PDF. All download links use this file until a replacement PDF is uploaded in Sanity.
