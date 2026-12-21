---
name: Halvorsen Tax & Bookkeeping
description: A Front Range trail map for your finances. Light sand grounds, pine bands, ledger rules, and one ridgeline that turns into a rising chart.
colors:
  pine: "#1f4d3a"
  pine-800: "#1f4d3a"
  pine-100: "#dfe9e3"
  slate: "#3b5b7a"
  slate-700: "#2e4862"
  copper: "#b8733d"
  sand: "#e9dfc9"
  sand-100: "#f2ebdc"
  sand-50: "#f8f4eb"
  white: "#ffffff"
  ink: "#1b2621"
  ink-2: "#46524c"
  line: "#ddd3bf"
typography:
  display:
    fontFamily: "Libre Caslon Display, Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.35rem + 3.1vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Libre Caslon Text, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.7rem, 1.25rem + 1.5vw, 2.4rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Libre Caslon Text, Georgia, Times New Roman, serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.3
  statement:
    fontFamily: "Libre Caslon Text, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.1rem, 1rem + 0.35vw, 1.3rem)"
    fontWeight: 700
    lineHeight: 1.25
  quote:
    fontFamily: "Libre Caslon Text, Georgia, Times New Roman, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  lead:
    fontFamily: "Source Sans 3, Source Sans Pro, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.05rem + 0.35vw, 1.32rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Source Sans 3, Source Sans Pro, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Source Sans 3, Source Sans Pro, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.01em"
rounded:
  control: "6px"
  media: "8px"
  pill: "0"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  section: "clamp(3.75rem, 7vw, 6.5rem)"
  wrap: "1200px"
  measure: "68ch"
components:
  button-primary:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.4rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.pine-800}"
    textColor: "{colors.white}"
  button-ghost:
    backgroundColor: "{colors.white}"
    textColor: "{colors.pine}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.4rem"
    height: "3.25rem"
  button-ghost-hover:
    backgroundColor: "{colors.pine-100}"
    textColor: "{colors.pine-800}"
  button-light:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.pine-800}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.6rem"
    height: "3.6rem"
  button-outline-light:
    textColor: "{colors.sand-50}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.6rem"
    height: "3.6rem"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.pine-800}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.8rem"
  tab:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.2rem"
    height: "3rem"
  tab-selected:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.white}"
  nav-link:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.75rem"
    height: "2.75rem"
  nav-link-hover:
    backgroundColor: "{colors.sand-50}"
    textColor: "{colors.pine}"
  credential-bar:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.sand}"
    typography: "{typography.statement}"
  cta-band:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.sand-50}"
  footer:
    backgroundColor: "{colors.sand-100}"
    textColor: "{colors.pine-800}"
---

# Design System: Halvorsen Tax & Bookkeeping

## Overview

**Creative North Star: "The Front Range Field Guide"**

Every page reads like a well-kept field guide to Northern Colorado: white and warm sand grounds, ruled ledger lines where a template would put cards, faint topographic contours in the sand fields, and one ridgeline at the foot of the hero whose right peak becomes a rising copper chart line. The system is calm, local and orderly. It is explicitly not the Wall Street navy-and-gold accounting look, and not a generic grid of rounded cards.

Density is generous. Sections breathe on a fluid vertical rhythm, type is large (18px body), and buttons are big and unmistakable because the client asked for big, clear buttons and the audience often arrives stressed. Pine green carries weight: it owns the primary action and one committed band per page (the credential bar after the hero, and the closing call band). Slate does the quiet structural work. Copper is a single, small signal that means "you are here" or "this is rising."

Grounds stay light everywhere. The darkest surface in the system is pine, used in bands, never as a page background; the footer is sand.

**Key Characteristics:**
- Light white and sand grounds; pine bands as the only dark surfaces.
- Hairline ledger rules (top borders) structure content instead of cards.
- Topographic contour texture in sand fields and on the pine call band.
- The ridgeline-into-chart SVG at the foot of each hero.
- Libre Caslon for headings and statements, Source Sans 3 for everything read at length.
- Copper reserved for location and the rising line.

## Colors

A client-pinned four-color palette (pine, slate, sand, copper) on white, with warm, slightly green ink neutrals.

### Primary
- **Front Range Pine** (pine): primary buttons, selected tabs, the credential bar and call band, map town pins and the office pin, the two-pixel top rules on lists of linked items and reasons. Also the logo peaks.
- **Deep Timber** (pine-800): every heading color, primary button hover, text on sand buttons, defined terms in ledgers.
- **Lichen Wash** (pine-100): ghost button hover fill only.

### Secondary
- **Granite Slate** (slate): icons (check marks, contact icons, quote marks, FAQ chevrons), the dashed trail between step numbers, logo subline, hover color for linked headings and town links, sign bullets, map water outline.
- **Deep Slate** (slate-700): body link color and the Spanish note on the contact page. Slate is also the accent for check icons, trail connectors and team roles.

### Tertiary
- **Survey Copper** (copper): the ridge chart line, the logo mark's chart stroke, the current town's map pin and its route line from the office, the current nav item underline, and the focus ring on light grounds.

### Neutral
- **Plain White** (white): default page ground, header, chips, inactive tabs, ghost buttons.
- **Trailhead Sand** (sand): the hero portrait plinth, photo placeholders, light buttons and headings on pine, the focus ring on pine bands, text selection.
- **Ledger Sand** (sand-100): top bar and tinted section fields. The footer is pine, with sand headings and light text.
- **Paper Sand** (sand-50): tinted sections, hero gradient floor, map ground, nav hover fill, text on pine bands.
- **Field Ink** (ink): body text.
- **Weathered Ink** (ink-2): supporting text, leads, ledger definitions, meta.
- **Ruled Line** (line): hairline rules, chip and tab borders, header and footer borders, the dashed calendar placeholder border.

### Named Rules
**The You Are Here Rule.** Copper marks only location and ascent: the ridge chart line, the logo chart stroke, the current map town and its route, the current nav item underline, and focus rings. Every other accent is slate or pine. If copper appears on a button, icon, rule or heading, it is wrong.

**The Deep Pine Rule.** No dark page backgrounds. Pine appears as committed bands: the credential bar, the why section, the call band and the footer. The call band and footer read as one block.

**The Focus Ring Rule.** Focus is a 3px deep pine outline offset 3px on light grounds; inside pine bands the same ring turns sand so it stays visible. Copper is no longer used for focus.

## Typography

**Display Font:** Libre Caslon Display (with Libre Caslon Text, Georgia)
**Body Font:** Source Sans 3 (with Source Sans Pro, system-ui)
**Heading Font:** Libre Caslon Text (with Georgia, Times New Roman)

**Character:** A tall, classic Caslon gives the firm a quiet, established voice; a clean humanist sans keeps the explanations easy to read for people who are already stressed.

### Hierarchy
- **Display** (400, fluid 2.25rem to 3.6rem, 1.08): H1 only, in Libre Caslon Display, held to about 16 to 18 characters per line. Also the call band H2, tab panel H3, the trail step numerals and the office label on the map. Blog post H1 runs a step smaller (up to 3.1rem).
- **Headline** (400, fluid 1.7rem to 2.4rem, 1.15): section H2s in Libre Caslon Text. Sidebar-scale H2s (signs, contact info, industries) drop to 1.6rem.
- **Title** (700, 1.2rem, 1.3): H3s, ledger terms, FAQ questions (1.15rem).
- **Statement** (700, fluid 1.1rem to 1.3rem, 1.25): the short Caslon statements in pine credential bars, sand on pine, with a sans line beneath.
- **Quote** (400 italic, 1.25rem, 1.5): testimonials, in Deep Timber.
- **Lead** (400, fluid 1.15rem to 1.32rem): hero and section intros in Weathered Ink, max 36rem.
- **Body** (400, 1.125rem, 1.6; 1.0625rem under 640px): running text, held to 68ch in prose and 70ch in posts (1.15rem).
- **Label** (700, 1.05rem, 0.01em): button text. Nav items are 600 at about 1.02rem. The logo subline is 600, 0.72rem, 0.18em tracking, uppercase, per the brand wordmark.

### Named Rules
**The Statement Not Numeral Rule.** Proof bars state facts in Caslon Text ("Closed by the 15th", "Enrolled Agent review"). Never oversized numerals, counters, or invented metrics.

**The Keyword H1 Rule.** The H1 follows the agency formula "[Services] in [City], [State]" and is set in Display; the design must accommodate a long, literal H1 rather than a short slogan.

## Layout

A 1200px centered container with a fluid gutter, and a fluid vertical section rhythm. Sections alternate white, Paper Sand tint, and Ledger Sand with contour texture.

The hero is a 7:5 grid: copy left (H1, lead, chips, two buttons), portrait or map right. The portrait sits on an offset sand plinth with contour texture and a floating name caption. The ridgeline SVG spans the full width at the hero's foot and fills into the next band (pine where a credential bar follows, white otherwise). Two-column splits pair a photo with prose. Lists of services, reasons, posts and counties use auto-fit column grids divided by top rules, not boxes.

Breakpoints: at 1120px the navigation collapses into a menu button with a dropdown panel. At 900px hero, splits, contact grid, call band and tab panels go single column, the credential bar becomes 2 by 2, the post TOC becomes static, and media moves above text. At 640px body steps down to 17px, buttons in an action row go full width, the trail steps turn vertical with a dashed slate spine, and the service-area map hides every label except the current town and the office and disables its links, so the town list beneath carries navigation. At 420px the logo and header tighten.

Blog posts use a 15rem sticky table of contents beside a 70ch body. The TOC is a details element, open at 901px and up, collapsed with a plus and minus marker below that.

### Named Rules
**The Map Shows, List Navigates Rule.** On phones the map is a picture of where you are; the town list is how you move. Never rely on tapping 13px map labels.

## Elevation & Depth

Flat by default. Depth comes from tonal grounds (white, sand tints, pine bands) and hairline rules. One soft ambient shadow exists and is reserved for things that float over the page: the hero portrait and its name caption, hero media, the services dropdown, and the mobile menu panel. Primary buttons gain a soft pine glow on hover.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 1px 2px rgb(27 38 33 / 0.06), 0 8px 24px -8px rgb(27 38 33 / 0.18)`): portrait, caption, hero media, dropdown, mobile nav.
- **Pine lift** (`box-shadow: 0 10px 22px -10px rgb(23 59 44 / 0.65)`): primary button hover only.

### Named Rules
**The Ruled Not Boxed Rule.** Content groups are separated by top rules (1px Ruled Line for ledgers, includes, counties, FAQ and contact info; 1px pine above tab panels and the "signs" aside; 2px pine above reasons, quotes, posts and linked service lists). Do not wrap them in shadowed or bordered cards.

## Shapes

Buttons and menu controls are square. Photos are 8px rounded. Chips and tabs are plain text, not pills; circles are used only for trail step numbers, author photos and map pins. Rules are straight hairlines. The only dashed shapes are the trail connector, the I-25 line and copper route on the map, and the calendar placeholder border. Topographic contours (a repeating SVG of soft horizontal curves in warm grey-sand at low opacity) are the recurring texture, applied to sand fields, the portrait plinth, photo placeholders, the calendar placeholder and the pine call band.

## Components

### Buttons
Big, clear and tactile.
- **Shape:** square corners, minimum height 52px (58px large, 44px small), 2px border.
- **Primary:** pine fill, white 700 label, trailing arrow icon. Hover deepens to Deep Timber, lifts 1px, gains the pine glow, and nudges the arrow 2px right.
- **Ghost:** white fill, pine border and text, leading phone icon. Hover fills Lichen Wash.
- **On pine bands:** Light (sand fill, Deep Timber text; hover white) and Outline Light (sand border at 70%, sand text; hover white border).
- **Text link:** bold pine with a small arrow, underline on hover.

### Chips
- **Style:** plain 600 text with a slate check icon, separated by thin vertical rules. Used for three hero proof points.

### Tabs
- **Style:** text tabs on a Ruled Line baseline; the selected tab has a 3px pine underline in deep pine text, hover shows a faint underline. The panel below opens with no border, two columns (Display H3 and copy left, ruled check list right), and rises in 6px on change. Without JS all panels show.

### Ledger Lists
The system's replacement for cards: a definition list in two columns, each row a top-ruled pair of a Caslon 700 term and Weathered Ink description.

### Navigation
- Sticky white header (97% opacity) over a sand top bar with hours on the left and "Se habla español" on the right. The header carries the phone number once, at a smaller size next to the Book button. Nav items are 600 sans, 44px tall; hover fills Paper Sand; the current page gets a 2px copper underline. Services opens a 22rem dropdown with the Float shadow. Phone and primary button sit at the right. Under 1120px a pine-outlined menu button opens a full-width panel.

### Credential Bar
A pine band directly under the hero: four cells divided by sand hairlines at 22% opacity, each a Caslon statement in sand over a pale sans line. Each service page carries its own set.

### Call Band
Pine, with a Display H2 in sand, supporting text, a white Light button and a tinted Outline Light button. Closes most pages, and the footer continues the same pine.

### Service-Area Map (signature)
Two layers in one figure. The drawn SVG (contours, I-25, US-34, Horsetooth, 20 towns, office pin) is the no-JS and crawler fallback. When the figure nears the viewport, `site.js` lazy-loads Leaflet 1.9.4 (unpkg, SRI-pinned) and swaps in a live OpenStreetMap map at the same aspect ratio: tiles toned to the sand palette with a CSS filter, 10px pine town dots, a sand-ringed pine office dot with a permanent "Our office" label, and on city pages the current town as a copper dot with a pulsing ring, a permanent label and a dashed copper route to the office. Popups give county, miles to the office and a link to the town page. The map never traps scrolling: wheel zoom only after a click, and on touch screens one finger scrolls the page (zoom buttons and taps still work).

### Motion
Small and quick, in the agency's house pattern. Heroes get one entrance on load (copy rises in sequence, the portrait or map settles, the portrait image unveils from a slight inset). Below the hero, section heads and the children of every list or grid fade up 18px as they enter, staggered 70ms by position and capped at 6 steps. Photos in split, why and team blocks unveil from a small inset while settling from a 1.06 zoom. Trail connectors draw in after their step. The header gains a soft shadow and a shorter bar once scrolled. Phones show 8 towns with a "Show all" button. All reveal styles key off `html.js`, so nothing is hidden without JavaScript, and everything is static under reduced motion.

### Trail Steps
Numbered process steps: Display numerals in 48px circles with a 2px pine ring on Paper Sand, joined by a dashed slate line; vertical on phones.

### Ridgeline (superseded)
The hero skyline is now the real foothills profile drawn as fine lines (see src/ridge-data.mjs). The earlier wave and copper chart were removed.

### Ridgeline (earlier)
A full-width SVG at the hero foot: the real foothills profile west of Fort Collins (SRTM elevation data), drawn as a pine hairline over a fainter slate range behind it. The line draws in once; static when reduced motion is requested. No fill, no wave, no copper chart.

### Calendar Placeholder
The booking embed slot on Contact: a dashed 2px Ruled Line border, Paper Sand with contours, 32rem tall, centered text, until the GHL calendar is installed.

## Do's and Don'ts

### Do:
- **Do** keep copper to the ridge chart, logo chart stroke, current map town and route, current nav underline and focus rings.
- **Do** separate content with top rules (1px line or pine, 2px pine) instead of cards.
- **Do** put one committed pine band after the hero and close with the pine call band; keep every other ground white or sand.
- **Do** set proof as Caslon statements with a sans line beneath.
- **Do** keep tap targets at 44px or more and body text at 17px or more.
- **Do** set H1s in Libre Caslon Display at 400 and let the long keyword formula wrap at 16 to 18 characters.
- **Do** let the town list carry navigation under 640px.
- **Do** keep every 6-word run of body copy unique across pages, and keep em and en dashes (and their HTML entities) out of all text; tools/check-content.py and tools/check-html.py enforce both.

### Don't:
- **Don't** use dark page backgrounds. Pine bands and the pine footer are the sanctioned exceptions.
- **Don't** use navy-and-gold Wall Street styling.
- **Don't** use copper for buttons, icons, headings or rules.
- **Don't** show oversized numerals, counters, star ratings or review counts.
- **Don't** wrap lists in shadowed, rounded cards; reserve the Float shadow for things that hover over the page.
- **Don't** draw waves or wavy contour texture on any section, and don't draw rules above paragraphs in the why list.
- **Don't** use handshake or piggy-bank stock imagery.
