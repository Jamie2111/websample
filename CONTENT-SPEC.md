# Halvorsen site: content spec for copywriters

Read `PRODUCT.md` in this folder first. It holds every client fact. This file says how to write and where to put it.

## The one rule that matters most

The agency (Peak Service) treats repeated text as a ranking penalty. **No sentence, and no run of 6 or more consecutive words, may appear on more than one page.** That includes headings, FAQ questions, CTA blurbs and service descriptions. A build script checks every page against every other page with a 6-word shingle test and fails on any shared run outside the nav and footer.

What this means in practice:
- Never reuse a sentence frame across pages ("Whether you run a X or a Y...", "From A to B, we...", "Our team of..."). Each city page needs its own structure of thought, not the same paragraph with a new town name.
- Vary headings genuinely. Not "Common Questions from Loveland Businesses" and "Common Questions from Windsor Businesses". Write a different heading each time ("What Loveland owners ask before switching", "Windsor questions we hear every spring").
- Short UI labels are fine to repeat (button text "Book a Free Call", "Call (970) 555-0142"). The template prints those, not you.
- The firm name "Halvorsen Tax & Bookkeeping" is fine to repeat; avoid wrapping it in the same 6-word phrase each time.

## Writing rules

- **Never use em dashes or en dashes** (the characters U+2014 and U+2013), and no HTML dash entities. Use periods, commas, parentheses or "to" for ranges ("1 to 25 employees").
- Voice: organized, friendly, straightforward, local. Plain English. Short sentences mixed with medium ones. No jargon without a one-clause explanation.
- Banned filler (these cause cross-page repeats and read as AI copy): "peace of mind", "focus on what you do best", "take the stress out", "we've got you covered", "trusted partner", "tailored solutions", "navigate", "seamless", "in today's", "look no further", "one-stop shop", "dive into", "game changer", "hassle-free", "rest assured", "unlock", "elevate", "empower", "journey", "landscape" (unless literally landscaping), "delve", "robust", "leverage".
- Do not invent: prices, review counts, star ratings, client counts, years-in-business beyond the facts, other client names, awards, staff. Illustrative scenarios are fine only when framed as hypothetical ("Say a Berthoud plumber with three trucks...").
- Never mention: financial statement audits, financial planning, investments, business valuations, competitors.
- Local facts: use only things you are confident are true (geography, highways, county, well-known landmarks, the character of the local economy). Do not state tax rates, populations, or specific local ordinances unless certain. When unsure, describe the business reality instead ("a crew that works on both sides of the county line").
- Mention Spanish service where it fits naturally, phrased differently every time.
- Inline links: write them as `[anchor text](/path/)`. Use descriptive anchors ("payroll for Greeley employers"), never "click here". Valid internal paths are listed below.
- Plain text only otherwise. No HTML, no markdown bold, no emoji.

## Internal paths

- `/` home, `/bookkeeping/`, `/tax-preparation/`, `/payroll/`, `/irs-tax-resolution/`
- `/service-areas/`, `/about/`, `/contact/`, `/blog/`
- City pages: `/bookkeeping-{slug}-co/` where slug is one of: loveland, windsor, greeley, wellington, timnath, berthoud, johnstown, estes-park, longmont, evans, severance, milliken, eaton, mead, firestone, frederick, laporte, bellvue, ault, lyons
- Blog posts: `/bookkeeping-mistakes-northern-colorado-contractors/`, `/irs-cp2000-notice-fort-collins/`, `/colorado-famli-small-employers/`

## SEO formulas (Peak Service house style)

- **H1** follows "[Service(s)] in [City], [State]". Home and service pages spell out "Colorado"; city pages use "CO". One H1 per page.
- **title**: about 50 to 60 characters, mirrors the H1, ends with "| Halvorsen" (short brand). Example: "Bookkeeping & Payroll in Greeley, CO | Halvorsen".
- **metaDescription**: 140 to 160 characters, unique, names the service, the place, one differentiator, and a soft action.

## Output format

Write one JSON file per page, UTF-8, valid JSON (escape quotes). Field shapes below. Paragraph strings are plain sentences with optional `[links](/path/)`.

### City page: `content/cities/{slug}.json`

```json
{
  "slug": "loveland",
  "city": "Loveland",
  "title": "...",
  "metaDescription": "...",
  "h1": "Bookkeeping and Tax Preparation in Loveland, CO",
  "heroLead": "Two sentences max. Who this is for in this town and what Halvorsen does for them.",
  "local": { "h2": "...", "paragraphs": ["...", "..."] },
  "industries": { "h2": "...", "items": [ { "name": "Short label", "text": "Two sentences." } ] },
  "services": { "h2": "...", "intro": "One sentence.", "items": [
    { "service": "bookkeeping", "text": "Two sentences specific to this town, with a link to /bookkeeping/." },
    { "service": "tax-preparation", "text": "..." },
    { "service": "payroll", "text": "..." },
    { "service": "irs-tax-resolution", "text": "..." }
  ] },
  "people": { "h2": "...", "paragraphs": ["..."] },
  "faq": { "h2": "...", "items": [ { "q": "...", "a": "Two to four sentences." } ] },
  "nearby": { "h2": "...", "intro": "One sentence.", "cities": ["windsor", "berthoud", "johnstown", "estes-park"] },
  "cta": { "h2": "...", "text": "One or two sentences." }
}
```

- 3 industries, exactly 4 service items (that order), 3 FAQ items, 4 to 6 nearby slugs (geographically close), 650 to 850 words of body copy in total.
- `local` must contain something only true of this town: its position (I-25, US-34, US-287, CO-14, the foothills, Poudre Canyon, Carbon Valley, the Big Thompson), its business mix, its relationship to Fort Collins (drive, which roads), seasonality.
- `people`: who at the firm typically handles clients from here and how meetings work (office visit in Fort Collins by appointment, phone, video, Ingrid visiting a job site). Vary which teammate you feature.
- Do not use any testimonial quote. The template inserts the assigned one where applicable.

### Service page: `content/services/{service}.json` (service = bookkeeping | tax-preparation | payroll | irs-tax-resolution)

```json
{
  "service": "bookkeeping",
  "name": "Bookkeeping",
  "title": "...", "metaDescription": "...",
  "h1": "Bookkeeping Services in Fort Collins, Colorado",
  "heroLead": "...",
  "includes": { "h2": "...", "intro": "...", "items": [ { "title": "...", "text": "..." } ] },
  "whoNeeds": { "h2": "...", "items": [ { "name": "...", "text": "..." } ] },
  "signs": { "h2": "...", "items": ["one-sentence sign", "..."] },
  "expert": { "h2": "...", "paragraphs": ["..."] },
  "howWeStart": { "h2": "...", "steps": [ { "title": "...", "text": "..." } ] },
  "faq": { "h2": "...", "items": [ { "q": "...", "a": "..." } ] },
  "otherServices": { "h2": "...", "items": [ { "service": "tax-preparation", "text": "One sentence on how it connects." } ] },
  "areas": { "h2": "...", "intro": "...", "cities": ["loveland", "windsor", "..."] },
  "cta": { "h2": "...", "text": "..." }
}
```

- 5 to 6 includes items, 4 whoNeeds, 5 signs, 4 steps, 3 to 4 FAQs, 3 otherServices, 8 area slugs, 1,000 to 1,300 words.

### Other pages

Shapes for home, about, service areas, contact, blog index, privacy and blog posts are given in each writer's brief.
