# The Urology and Kidney Centre

A Next.js App Router and TypeScript website for the Urology and Kidney Centre in Bhubaneswar. The approved wording and photos come from the practice’s public WordPress site. Pages render to HTML at build time, and appointment requests use a Next.js server action.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open [the local site](http://127.0.0.1:3000/). If port 3000 is in use, run `npm run dev -- --port 3217` and open the URL printed in the terminal. To verify a production build, stop the dev server first.

```sh
npm run build
npm start
```

Run `npm run audit` in a second terminal. To test another port, pass the URL as an argument, for example `npm run audit -- http://127.0.0.1:3100/`. `npm run typecheck` runs TypeScript checks separately.

## Content and SEO

| File | What to edit |
| --- | --- |
| `lib/site.ts` | Practice identity, contact details, maps, social links, imagery descriptions and educational sources |
| `content/reference.json` | Imported copy, page headings, gallery manifest and source metadata for the approved reference pages |
| `public/reference-media/` | The approved clinic logo, favicon, banners, gallery, article and treatment media |
| `scripts/import-reference.mjs` | Refresh the local snapshot and media from the reference’s two public sitemaps |
| `lib/services.ts` and `lib/articles.ts` | Route relationships, service schemata, and fallback content |
| `lib/seo.ts` | Page titles, descriptions, keyword plan, social sharing defaults, canonical overrides and JSON-LD |
| `app/sitemap.ts` and `app/robots.ts` | Public XML sitemap and crawler rules |
| `app/reference.css` and `app/globals.css` | Reference styling and shared responsive styles, typography and motion |

Article and service metadata start with their own content. To override a title, description, canonical URL or social image, add its full path, including the trailing slash, to `seo.pageOverrides` in `lib/seo.ts`. Use a public path or an absolute HTTPS URL for `canonical` or `socialImage`. Place local share images under `public/images/`. Keywords are a planning list for editors.

## Appointments

Copy `.env.example` to `.env.local` if setting local values. Without delivery credentials the form validates the request and prepares an email draft that the visitor can send. Call and email links are available on the Contact page.

For online delivery, set `RESEND_API_KEY`, `APPOINTMENT_FROM` and `APPOINTMENT_TO` in the hosting environment. Use a verified sending address and the clinic’s approved inbox. Deploy again so the form displays the right submission mode. The website uses the provider’s response to report success and leaves scheduling confirmation to the clinic. Exercise the live flow in staging with synthetic details and a controlled inbox before switching the recipient to the clinic.

The form is for scheduling details. The website has no appointment database. Review the hosting and delivery provider’s retention settings and the site’s privacy copy before enabling production delivery.

## Custom domain and HTTPS

1. Deploy the repository as a Next.js application to a host with Node support, such as Vercel. Use the standard build command `npm run build`. For a self-hosted service, run `npx next start --hostname 0.0.0.0` behind your HTTPS reverse proxy.
2. Add the domain you control in the host’s domain settings and configure the DNS records it provides. Wait for its TLS certificate to issue. Forward HTTP and alternate hostnames to the chosen HTTPS hostname with permanent redirects.
3. Keep `SITE_INDEXABLE=false` for staging and previews. For the authorized production site, set `SITE_URL` to the canonical HTTPS origin and `SITE_INDEXABLE=true`, then rebuild and deploy. Check the returned canonical, `/robots.txt`, `/sitemap.xml`, and a missing URL over HTTPS.
4. If replacing the original site, keep the supported URLs, check historical inbound links and redirect retired URLs to relevant pages where possible. Confirm the clinic’s approved identity, medical copy, contact details, and assets before making the production site indexable.

[Next.js deployment documentation](https://nextjs.org/docs/app/getting-started/deploying)

## Google Search Console

1. Add the production domain in Search Console. Verify a Domain property with Google’s DNS TXT record.
2. For a URL-prefix property using the HTML tag method, set `GOOGLE_SITE_VERIFICATION` to the value inside the tag’s `content` attribute, then redeploy. Return to Search Console and verify.
3. Submit `https://your-domain/sitemap.xml`. Use URL Inspection to check the home page and representative treatment, contact and guide pages. Confirm Google can fetch the pages and sees the intended canonical.

[Verify your site ownership](https://support.google.com/webmasters/answer/9008080) · [Submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Refresh the approved content

The committed snapshot and media are sufficient for a build. To intentionally refresh them from the authorized public site, run `npm run import:reference -- --refresh` on a machine with network access. Review any reported missing pages or images, then run the build and HTTP audit. The importer downloads public sitemap routes, sanitizes markup, compresses local media and maps the appointment form, Google Maps and other interactive sections to local components.
