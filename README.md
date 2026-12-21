# Halvorsen Tax & Bookkeeping: sample site (Peak Service style)

Fictional sample client. Static HTML/CSS, 34 pages, generated from JSON content by a dependency-free Node script.

## Build and preview

```bash
node src/build.mjs
```

```bash
python3 -m http.server 4321 --directory dist
```

Output goes to `dist/`. Upload that folder to any static host, or paste page HTML into GoHighLevel / WordPress.

## Quality gates (run before every publish)

```bash
python3 -I tools/check-content.py 6 --counts
```

```bash
python3 -I tools/check-html.py dist 6
```

- `check-content.py` checks every JSON content file: no 6+ word run shared between pages, no em/en dashes, no banned filler phrases, valid JSON.
- `check-html.py` checks the rendered pages the same way (main content only; header, nav, footer, top bar and button rows are boilerplate and skipped). Both currently report 0.

## Site map

| Type | URLs | H1 formula |
|---|---|---|
| Home | `/` | Bookkeeping, Tax Preparation and Payroll in Fort Collins, Colorado |
| Services (4) | `/bookkeeping/`, `/tax-preparation/`, `/payroll/`, `/irs-tax-resolution/` | [Service] Services in Fort Collins, Colorado |
| Cities (20) | `/bookkeeping-{town}-co/` | Bookkeeping [and a locally relevant second service] in [Town], CO |
| Hub | `/service-areas/` | Tax and Bookkeeping Services Across Northern Colorado |
| About | `/about/` | About Ingrid Halvorsen, Enrolled Agent in Fort Collins, Colorado |
| Contact | `/contact/` | Contact Halvorsen Tax & Bookkeeping in Fort Collins, CO |
| Blog | `/blog/` + 3 posts at root slugs | Hyper-local long-tail titles |
| Legal | `/privacy-policy/`, `404.html` | |

Plus `sitemap.xml`, `robots.txt`, canonical + Open Graph tags on every page, and one JSON-LD graph per page (AccountingService with a stable `@id`, Person with EA/ProAdvisor/Xero credentials, Service, FAQPage, BreadcrumbList, BlogPosting, WebSite on home).

## Before launch (client to-dos)

1. **GHL calendar:** replace the placeholder block in `src/build.mjs` (search `data-ghl-calendar`) with the "Free 20-Minute Discovery Call" embed. It renders on `/contact/#book` only; every "Book a Free Call" button links there.
2. **Photos:** placeholder stock photos are listed in `src/photos.mjs`. Replace with real headshots (Ingrid, Marcus, Priya), team, office and job-site photos. Keep the `w`/`h` aspect values accurate to avoid layout shift.
3. **Domain:** `SITE.url` in `src/site.mjs` is `https://halvorsentax.example`. Change it to the real domain and rebuild (canonicals, sitemap and schema all follow).
4. **Office coordinates:** `SITE.geo` is an approximate south Fort Collins point. Set the real lat/lng (the map pin and the "mi to the office" figures use it).
5. **Fonts:** loaded from Google Fonts for the sample. For best Core Web Vitals, self-host Libre Caslon Display, Libre Caslon Text and Source Sans 3 as WOFF2.
6. **Map tiles:** the live service-area map uses Leaflet with the public OpenStreetMap tile server, which is fine for a sample but not meant for commercial traffic. Before launch, switch the `tileLayer` URL in `src/site.js` to a tile provider with an account (for example MapTiler, Stadia Maps or Thunderforest) and keep its attribution. The drawn SVG map stays as the fallback if tiles or the script fail.
7. **Spanish copy:** have a native speaker review the Spanish paragraphs (home, contact, Evans).

## Placeholder photo credits (Unsplash License)

Ingrid (headshot and reading photo): Christina @ wocintechchat.com. Marcus: Diego Suarez. Priya: IMANA. Team and cafe owners: Vitaly Gariev. Cafe employees (payroll) and advisor meeting (IRS): Vitaly Gariev. Why choose us photos: Gabrielle Henderson, Swello, Resume Genius, Docusign and Vitaly Gariev. Client meeting (why section): Amy Hirschi. Tax forms and desk: Kelly Sikkema. Office: S O C I A L . C U T. Job site: ThisisEngineering. Front Range view: Kristian Ranstrom. Horsetooth Rock: Ivan Evans. The social share image is `src/share.png`, rendered from `tools/share-card.html`. Photo page links are in `src/photos.mjs`. These are stock models, not the real team: swap them for real photos before launch.

## Fact-check list (flagged by the writers)

Local and tax details the copywriters were not 100% sure of. Verify, then edit the matching JSON in `content/`.

- **Geography:** Bellvue's position relative to Horsetooth Reservoir; Evans and the South Platte; Johnstown's older core "off CO-60"; Berthoud's downtown on Mountain Avenue; Ted's Place at CO-14/US-287 (Laporte); Lyons sandstone quarrying "over a century"; CO-14 through Ault; drive times on every city page (estimates).
- **Tax statements:** 1099 threshold wording (kept deliberately vague); first-time abatement needing three clean prior years; annualized estimated-tax method; STR Schedule E vs C; DR 0104X filing within 30 days of an IRS change; FAMLI 2027 rate 0.86% and wage cap (the post tells readers to confirm on famli.colorado.gov).
- **Firm processes not in the questionnaire** (confirm or remove): secure document portal or upload link; Marcus explaining pay stubs to Spanish-speaking employees; Ingrid's quarterly video check-ins for remote clients; Ingrid visiting job sites in Mead and Eaton; clients logging in to view their own QBO or Xero file; "we don't prepare specialized farm returns" (Eaton FAQ).

## Deploy to Vercel

1. Set the real domain first: change `SITE.url` in `src/site.mjs`, then rebuild. Canonicals, the sitemap and schema all use it.
2. Push this folder to a GitHub repository (Vercel imports from GitHub).
3. In Vercel, choose "Add New Project", import the repository, and accept the detected settings. `vercel.json` sets the build command (`node src/build.mjs`) and the output folder (`dist`), and there is no install step because the build has no dependencies.
4. Under Settings, Domains, add the client's domain and follow the DNS instructions.
5. Confirm `/sitemap.xml`, `/robots.txt` and the 404 page on the live URL.

The 404 page is served automatically from `dist/404.html`.
