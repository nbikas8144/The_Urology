# Reference and SEO audit

## Reference website

Reviewed 11 December 2026. Permission to reproduce the reference design, text and images was confirmed for this project. The public sitemap index listed 18 pages and 29 articles, all of which are included in the local snapshot. The address, phone, email, public dates, authored articles, and article review notes use the published practice content.

| Area                         | Observed on the reference                                                                                                                                                                                   | Implemented in this project                                                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home                         | Image-led banner, introduction and credentials, conditions, booking callout, additional treatments, experience, care process, practice highlights, latest blog, appointment form, videos and Google Reviews | Original wording, section order, two approved banners, original photos and reviews, and working slideshow, review navigation and booking controls |
| Appearance                   | Outfit typography, navy and bright blue, white headers, doctor and procedure photography, a rotating banner and floating contact actions                                                                    | Outfit, the approved logo and favicon, reference colors and responsive sections, plus keyboard controls and reduced-motion support                |
| Treatment and robotic routes | Eight service guides and four robotic procedure guides, with consultation calls to action, follow-up guidance and FAQs                                                                                      | All 12 guide URLs with original content, approved images and interactive FAQs                                                                     |
| Robotic landing page         | Navigation and footer loaded. The content area was empty.                                                                                                                                                   | A hub linking to the four declared procedure pages                                                                                                |
| About                        | Introduction, qualifications and experience toggles, approach, appointment form, reviews and FAQs                                                                                                           | Original content with expandable details and a working appointment form                                                                           |
| Gallery                      | Practice photography including clinician, conference and operating room images                                                                                                                              | All 26 approved gallery photos in a keyboard-operable lightbox                                                                                    |
| Resources                    | Blog archive and individual articles, plus WordPress category and author variants                                                                                                                           | The original archive and the 29 published articles at their existing paths, with redirects for reviewed archive variants                          |
| Contact                      | Five scheduling fields and a Google Maps embed                                                                                                                                                              | Validated contact fields, administrative note, pending and result states, click-to-load map, and phone, email and directions links                |

The normal prostate volume article was recovered in the second audit and is present at its original URL. The Blogs category archive redirects to the full Blogs listing. The WordPress form, slider, gallery and review controls were rebuilt as local Next.js components.

[Reference homepage](https://Kishorekumarbeheraurology.com/) · [Page sitemap](https://Kishorekumarbeheraurology.com/page-sitemap.xml) · [Post sitemap](https://Kishorekumarbeheraurology.com/post-sitemap.xml) · [Normal prostate volume article](https://Kishorekumarbeheraurology.com/blogs/what-is-the-normal-prostate-volume-in-cc-by-age/)

## Keyword research

This plan is qualitative. It uses local provider results, the reference’s indexed treatment pages and common patient questions. It includes no search-volume or keyword-difficulty estimates.

| Intent                  | Search terms                                                                                                               | Target                               |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Primary local discovery | urologist in Bhubaneswar, uro-oncologist in Bhubaneswar                                                                    | Home and clinician profile           |
| Service discovery       | kidney cancer treatment, kidney stone treatment, robotic urology surgery, laser prostate surgery                           | Corresponding guide or hub           |
| Long-tail treatment     | robotic prostate cancer surgery in Bhubaneswar, laser stone surgery in Bhubaneswar, kidney cancer second opinion in Odisha | Specific treatment pages and contact |
| Location and brand      | Dr. Kishore Kumar Behera urology, Urology and Kidney Centre, Kims Hospitals Saheed Nagar urologist                         | Home, About and Contact              |
| Patient information     | early symptoms of an enlarged prostate, kidney stones without open surgery, BCG treatment for bladder cancer               | Individual guides                    |

[Kims Hospitals clinician profile](https://Kimshospital.com/dr-kishore-kumar-behera/) · [Bhubaneswar urologist provider result](https://www.kimshospitals.com/bhubaneswar/doctors/dr-sarbjit-mohapatra/) · [Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## Search and indexing implementation

- The shared SEO configuration provides unique titles and descriptions, self-referencing canonical URLs by default, Open Graph and X cards, verification tag support and page overrides.
- Prerendered HTML includes meaningful text, one primary heading, page landmarks, crawlable internal navigation and image alternative text.
- The XML sitemap includes declared canonical routes. Robots rules expose the sitemap, previews send `noindex`, archived variants use permanent redirects, and unknown routes return a custom HTTP 404.
- JSON-LD identifies the website, medical clinic and clinician. It also describes visible breadcrumbs, treatment services and original patient-guide summaries. It contains no star ratings or testimonials.
- The public address and phone are used consistently across Contact, the footer, and the clinic schema. Maps and official profile links use the reference’s business information.
- Approved banner and page images are compressed locally as WebP. The first banner has high fetch priority, below-the-fold media use lazy loading, and Outfit is self-hosted. JavaScript handles navigation dismissal, slideshow and gallery controls, scheduling and user-initiated map loading.

[Google site names guidance](https://developers.google.com/search/docs/appearance/site-names) · [Google business details guidance](https://developers.google.com/search/docs/appearance/establish-business-details) · [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Image assets

The active site uses 187 compressed source images in `public/reference-media/`, plus smaller responsive versions of both banners and larger homepage photos. The source media include approved clinic branding, the gallery, and original treatment and article images. `content/reference.json` holds the route and media records. Google review attribution links to the public practice listing.

## Production build and page checks

- Next.js production compilation and TypeScript checks passed. The public HTML audit covered all 47 reference pages and the appointment privacy page, 1,122 internal links and anchors, 211 image responses, canonical and social metadata, JSON-LD syntax, sitemap, robots, permanent redirects and a custom HTTP 404. The runtime dependency audit reported zero known vulnerabilities.
- The deploy configuration was exercised on loopback using a reserved example origin and a synthetic Google verification token. The rendered HTML showed the expected HTTPS canonical, verification tag and `index, follow`. The default build uses `noindex, follow`.

## Browser and accessibility checks

- Checked the restored homepage at 320, 390, 768, 980 and 1,280 CSS pixels in Chromium. Checked Contact, Blogs, the recovered article and Gallery at 320 and 390 pixels. Document width matched the available viewport in those checks.
- Verified keyboard navigation through Resources, the recovered article, both slideshow images, all 26 gallery images, the gallery next and Escape controls, and focus restoration after closing the appointment popup. The checked flows logged no browser errors or warnings.
- Checked the heading order and link names across all 47 imported pages. The eight imported reviews have accessible rating labels.
- Verified server-side validation feedback and the valid email-draft state with synthetic details. The existing appointment tests also cover India date boundaries, provider acceptance and failure with mocked responses, and retry keys. Live delivery requires the clinic’s approved sending credentials and inbox. The WhatsApp destination matches the link opened by the original site.

## Lighthouse performance

Measured the restored production homepage on loopback using Lighthouse 12.8.2 and Chrome. The local preview advertises `noindex`. Search metadata, links, structured data and crawl files were checked by the separate route audit.

| Profile | Performance | Accessibility | Best practices |    LCP |  CLS | Total blocking time |
| ------- | ----------: | ------------: | -------------: | -----: | ---: | ------------------: |
| Mobile  |          92 |           100 |            100 | 3.29 s | 0.00 |               73 ms |
| Desktop |         100 |           100 |            100 | 0.69 s | 0.00 |                0 ms |

The final lab run met the performance-score and CLS targets for both profiles. Mobile LCP exceeded the 2.5-second target. Total blocking time is a lab diagnostic. INP needs real interactions and field data.

## Launch and measurement limits

The QA environment was local. Safari and Firefox compatibility, production TLS and DNS, Search Console ownership, actual indexing, and live delivery remain unverified. Real-user LCP, INP and CLS require field data after deployment. Run the release checks in the [deployment instructions](README.md) against the authorized domain.
