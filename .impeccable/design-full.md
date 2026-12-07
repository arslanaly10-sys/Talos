---
name: Talos
description: Enterprise AI, cloud, software and cybersecurity, guarded like bronze and marked by hand.
colors:
  parchment: "#f6f4ef"
  sand: "#efece4"
  line: "#d9d5cb"
  ink: "#0f1115"
  ink-2: "#3a3f4a"
  muted: "#5a5f6b"
  bronze: "#b8732e"
  bronze-deep: "#8a5420"
  bronze-light: "#e8b07a"
  volt: "#2f5bff"
  volt-soft: "#dce3ff"
  marker: "#ffd23f"
  night: "#0a0b0e"
  graphite: "#15171c"
  graphite-2: "#2a2c33"
  bone: "#f2efe8"
  ash: "#b9b4aa"
  signal: "#3fe0d0"
  white: "#ffffff"
typography:
  wordmark:
    fontFamily: "Unbounded, IBM Plex Sans Arabic, system-ui, sans-serif"
    fontSize: "clamp(84px, 17vw, 240px)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.05em"
  display:
    fontFamily: "Unbounded, IBM Plex Sans Arabic, system-ui, sans-serif"
    fontSize: "88px"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Unbounded, IBM Plex Sans Arabic, system-ui, sans-serif"
    fontSize: "60px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Unbounded, IBM Plex Sans Arabic, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  body-lg:
    fontFamily: "Inter, IBM Plex Sans Arabic, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter, IBM Plex Sans Arabic, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: "Inter, IBM Plex Sans Arabic, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
  micro:
    fontFamily: "JetBrains Mono, IBM Plex Sans Arabic, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono, IBM Plex Sans Arabic, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.16em"
  hand:
    fontFamily: "Caveat, IBM Plex Sans Arabic, cursive"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  md: "6px"
  xl: "16px"
  2xl: "18px"
  3xl: "24px"
  full: "9999px"
spacing:
  gutter-sm: "24px"
  gutter-md: "40px"
  gutter-lg: "56px"
  section-sm: "96px"
  section-lg: "144px"
  container: "1328px"
components:
  button-primary:
    backgroundColor: "{colors.bronze-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "56px"
  button-ink-hover:
    backgroundColor: "{colors.bronze-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "52px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  nav-pill:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "64px"
  nav-link-active:
    backgroundColor: "{colors.sand}"
    rounded: "{rounded.full}"
    padding: "10px 16px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "14px 16px"
  card-paper:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.3xl}"
    padding: "24px"
  card-night:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.bone}"
    rounded: "{rounded.3xl}"
    padding: "40px"
  cta-ticket:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "64px 96px"
  eyebrow:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
---

# Design System: Talos

## Overview

**Creative North Star: "The Bronze Guardian"**

Talos is named after the bronze guardian of Greek myth, the first intelligent machine, built to protect. The system works the same way: a solid, warm, watchful structure that enterprise buyers can trust, with a human hand visibly at work on top of it. Bronze is the metal, parchment and night are the ground it stands on, and a yellow marker, a blue pen loop and handwritten notes are the engineer's marks that keep it from feeling cold.

The energy comes from a creative-studio layout, toned for technology leaders: a giant wordmark, oversized extra-bold headlines, technical objects (chips, shields, terminals, uptime bars, certificate seals) floating around them, and bold hand-drawn scribbles that draw themselves in. Light parchment sections alternate with near-black night sections, so long pages read in chapters. Motion is medium: things bob, reveal and draw, but nothing performs for its own sake.

Security and evidence anchor the look. Certifications appear as round seals, numbers appear huge and exact, and every decorative object is something Talos actually works with. Arabic is an equal: every layout mirrors in right-to-left, and only the Latin TALOS wordmark stays fixed.

**Key Characteristics:**
- Giant Unbounded wordmark and extra-bold display headlines with tight tracking.
- Warm parchment light sections alternating with night-black dark sections.
- Bronze as the brand metal, volt blue and marker yellow as hand-drawn accents.
- Bold marker scribbles (loops, underlines, sparks, bolts, arrows) that draw on load.
- Floating 3D-feeling tech objects with soft drop shadows; everything else is flat.
- Chunky, fully rounded pill controls with 2px ink outlines.
- Mono uppercase labels with a bronze dot, like annotations on a spec sheet.
- Full RTL mirroring; Latin wordmark stays fixed.

## Colors

A warm metal-on-paper palette: bronze and ink carry the brand, two bright accents behave like pens on a sketch, and a night range carries the dark chapters.

### Primary
- **Guardian Bronze** (bronze): the brand metal. Bullet dots on eyebrows, the footer wordmark, spark and bolt scribbles, icon fills, the "+" on big numbers, hover fill on service-row arrows. On light backgrounds use it for large type, icons and graphics only.
- **Forged Bronze** (bronze-deep): the solid fill for primary actions and any bronze surface carrying white text, because it passes AA contrast where Guardian Bronze does not. Also the hover colour of ink buttons.
- **Molten Bronze** (bronze-light): highlights inside gradients, terminal prompts, and bronze text on night backgrounds.

### Secondary
- **Volt Pen** (volt): the blue ballpoint. The loop scribble around the wordmark's O, focus rings, node-graph strokes, the cloud object and one case-study tint. Interactive focus is always Volt Pen.
- **Volt Wash** (volt-soft): the pale tint of volt for chart bars and quiet blue surfaces.

### Tertiary
- **Highlighter Yellow** (marker): the underline scribble under headlines, text selection, the open state of FAQ toggles. It highlights; it never carries body text.
- **Signal Cyan** (signal): terminal success lines and chip icons on dark surfaces only. It reads as a system status light.

### Neutral
- **Parchment** (parchment): the default light canvas.
- **Sand** (sand): quiet fills on parchment: active nav links, icon tiles, toggle circles.
- **Rule Stone** (line): hairline rules, input borders, dashed placeholders.
- **Guardian Ink** (ink): primary text, 2px outlines, solid ink buttons, the mobile menu button.
- **Slate Ink** (ink-2): secondary text and intros on light backgrounds.
- **Muted Slate** (muted): eyebrow labels, captions, metadata.
- **Night** (night): dark sections, the footer, the CTA backdrop.
- **Graphite** (graphite) and **Graphite Rule** (graphite-2): cards and the 1px gaps between them inside dark sections.
- **Bone** (bone) and **Ash** (ash): primary and secondary text on night.
- **White** (white): the nav pill, inputs and paper cards on parchment.

### Named Rules
**The Forged Fill Rule.** White text never sits on Guardian Bronze. Any bronze surface that carries text uses Forged Bronze (about 6:1); Guardian Bronze (about 3.3:1) is for graphics, icons and large display type.

**The Two Pens Rule.** Volt Pen and Highlighter Yellow are marks, not surfaces. They draw, underline, outline and highlight. The exceptions are one case tint and the CTA mosaic tiles, which act like a single pen stroke across the page.

**The Chapter Rule.** Pages alternate parchment and night sections; two dark chapters never sit next to each other without a light one between, except the closing CTA running into the footer.

## Typography

**Display Font:** Unbounded (with IBM Plex Sans Arabic for Arabic, then system sans)
**Body Font:** Inter (with IBM Plex Sans Arabic; on the Arabic site Plex leads)
**Label/Mono Font:** JetBrains Mono
**Handwritten Font:** Caveat

**Character:** Unbounded's wide, rounded extra-bold shapes give the brand its machine-built weight; Inter keeps reading plain and businesslike; JetBrains Mono labels and Caveat notes are the two voices of the engineer annotating the work.

### Hierarchy
- **Wordmark** (900, clamp 84–240px, line-height 1, -0.05em): the hero TALOS and the footer sign-off only.
- **Display** (800, 48px mobile to 88px desktop, 1.02): page titles on inner pages.
- **Headline** (800, 36px mobile to 60px desktop, 1.05, tight tracking): section titles and the CTA headline.
- **Title** (800, 24–36px, 1.1): service names in rows, card titles, big stat numbers use 900.
- **Body large** (400, 18–20px, 1.625): section intros, max about 42rem (max-w-2xl).
- **Body** (400, 16px, 1.5): everything else, including form fields.
- **Nav** (500, 15px): navigation links and compact controls.
- **Micro** (400, 12px mono, no tracking): readouts inside decorative objects (terminal lines, card captions). 12px is the floor for any visible text.
- **Label** (400, 12px, 0.16em, uppercase mono): eyebrows with a bronze dot, metadata, footer column titles. Tracking drops to 0 on the Arabic site, because connected script must not be letter-spaced.
- **Hand** (700, 24–30px): a single short line of handwritten warmth above a headline, in Guardian Bronze.

### Named Rules
**The Arabic Equal Rule.** On the Arabic site, display text switches to IBM Plex Sans Arabic at 700 with no negative tracking, because Unbounded has no Arabic glyphs. Only the TALOS wordmark stays in Unbounded and stays left-to-right.

**The One Hand Rule.** Handwriting appears at most once per section, as a short aside. It never carries information a reader needs.

## Layout

Content sits in a 1328px container with 24px side padding on mobile, 40px on tablet and 56px on large screens. Sections breathe: roughly 96px vertical padding on mobile and up to 144px on desktop. Headlines sit left (start) with intros capped near 42rem; full-bleed elements (hero, CTA mosaic, footer wordmark) break the container on purpose.

The hero is a full-viewport stage: the wordmark centred at about a third of the height, five floating objects around it (one per service: AI chip, data pipeline, cloud, deploy terminal, bronze lock; only the lock shows below 1024px), the promise and a plain positioning line under it, and a bottom row with the proof line and certifications on the start side and "Start a project" plus "Explore services" on the end side. Lists are big numbered rows separated by rules (number, icon tile, name, summary, arrow), not card grids. Dark sections use grids of cards separated by 1px Graphite Rule gaps inside one rounded container. Work cases stagger: every second card drops 80px.

Every layout uses logical properties (start/end, ps/pe, ms/me) so it mirrors in Arabic. Directional icons (arrows) flip in RTL; non-directional ones do not.

## Elevation & Depth

Flat by default, with lifted objects. Paper and night sections, rows, cards and inputs sit flat and are separated by colour, rules and borders. Shadows belong only to things that float above the page: the hero's tech objects, the nav pill, the bronze lock and service-icon orbs, and the CTA ticket. Those shadows are soft, long and offset downward, tinted with ink (or bronze for bronze objects, volt for the volt card), as if lit from above.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 24px 40px -20px rgba(15,17,21,0.35)`): floating hero cards and objects.
- **Float deep** (`box-shadow: 0 24px 40px -20px rgba(15,17,21,0.45)`): dark floating objects (terminal, chip).
- **Bronze glow** (`box-shadow: 0 30px 40px -20px rgba(110,63,18,0.6)`): bronze orbs.
- **Nav rest / scrolled** (`0 8px 24px -18px rgba(15,17,21,0.3)` / `0 12px 32px -16px rgba(15,17,21,0.35)`): the fixed nav pill.
- **Ticket** (`0 40px 80px -30px rgba(0,0,0,0.7)`): the CTA ticket over its mosaic.
- **Paper edge** (`0 1px 0 #e4e0d6`): the only shadow allowed on flat cards: a 1px bottom edge.

### Named Rules
**The Lifted Objects Rule.** If it does not float, it does not cast a shadow. Hover on rows and cards changes colour (white fill, ink fill), never elevation.

## Shapes

Round and friendly at the edges, solid in the middle. Controls are full pills (9999px). Cards and grids use 24px corners, icon tiles and inputs 16px, floating hero cards 18px. The CTA ticket is the one near-square object (6px), with real punched holes (masked cut-outs that show the mosaic behind) and dashed tear lines to read as a pass. Circles carry meaning: certification seals, arrow buttons, toggle buttons and orbs. Outlines are 2px Guardian Ink on interactive outlines and 3px on seals; hairlines are 1px Rule Stone.

Hand-drawn scribbles are the irregular counterpoint: loose, heavy strokes (7–14 units in their viewBox) with round caps, drawing in with a stroke-dash animation.

## Components

### Buttons
Chunky and confident: full pills, bold labels, big targets.
- **Shape:** fully rounded (9999px), 52px tall (56px for large).
- **Split button (signature):** a label pill and an icon pill (arrow plus spark) joined by a 4px gap, built as one link or button. Tones: Forged Bronze (primary), Guardian Ink, ink outline, and bone outline on dark. Icon pill has 2px less padding on its outer side.
- **Hover:** both pills change fill together (bronze to ink, ink to bronze, outline to filled). The arrow slides out and a copy slides in (300ms, cubic-bezier(0.2, 0, 0, 1)); the spark turns 90°. Movement only under motion-safe; colour changes always.
- **Press:** whole button scales to 0.96 over 150ms ease-out; disabled buttons never scale and drop to 60% opacity.
- **Nav CTA:** compact ink pill (44px) with the arrow in a 32px bronze circle at its end.
- **Icon circles:** 48px circles with a 2px ink outline (row arrows), filling bronze on hover.

### Chips
- **Eyebrow:** 8px bronze dot plus 12px uppercase mono label in Muted Slate (Ash on night). Used above every section title.
- **Language switch:** 44px pill, 1px Rule Stone border, ink border on hover.

### Cards / Containers
- **Paper card:** white, 24px corners, Paper edge shadow, 24px padding, centred content (certifications).
- **Night grid:** one 24px-rounded container in Graphite Rule, cells in Graphite or Night with 32–40px padding, separated by 1px gaps (stats). Certification seals sit below it on Graphite cards in the same dark evidence chapter.
- **Claim row (why us):** no card; a 2px ink rule on top, a display title, one sentence, and a bronze-deep proof line with a shield icon naming the evidence. Never more than four.
- **Case card:** tinted full-colour panels (ink, volt, bronze, marker) with a faint 48px grid texture and mono metadata.
- **Floating hero card:** white, 18px corners, Float shadow, gentle 6s bob.

### Inputs / Fields
- **Style:** white field, 1px Rule Stone border, 16px corners, 14px by 16px padding, 16px text.
- **Focus:** border turns Guardian Ink; the global focus ring is a 3px Volt Pen outline offset 3px.
- **Error:** alert text in deep red (#b42318) next to the submit button.

### Navigation
- **Style:** a fixed white pill (64px) floating 12–20px from the top, slightly translucent with backdrop blur, shadow deepening on scroll. Logo mark plus Talos wordmark and tagline at start; links in the middle; language switch and contact CTA at end.
- **States:** links are 15px medium in pill hit areas; hover and the current page get a Sand fill.
- **Mobile:** an ink menu button opens a full-screen night menu with large links and a full-width bronze contact pill.

### Scribbles (signature)
Hand-drawn SVG marks in five shapes: loop, underline, spark, bolt, arrow. Underline in Highlighter Yellow under key headlines; loop in Volt Pen; spark and bolt in Guardian Bronze. They draw in over 1.6s once, never loop. The hero carries two: the underline and one bronze spark. Never place a bolt near the lock or shield objects; it reads as a breach.

### CTA Ticket (signature)
A parchment ticket (6px corners, punched holes and dashed tear lines on both sides) centred over a mosaic of Talos tech tiles under a 65% night tint. Contents: a handwritten line, a headline with a yellow underline, one sentence, the split button and, once a real address exists, an email link.

## Do's and Don'ts

### Do:
- **Do** fill bronze surfaces that carry text with Forged Bronze (#8a5420), never Guardian Bronze.
- **Do** put a bronze-dot mono eyebrow above every section title.
- **Do** use scribbles sparingly: one or two per screen, on the words that matter.
- **Do** make every floating object stand for a service Talos delivers, and never print a metric on it that is not backed by evidence.
- **Do** keep controls as full pills with 2px ink outlines and at least 44px targets.
- **Do** write layout with logical properties and check every change in Arabic.
- **Do** keep focus rings as a 3px Volt Pen outline.
- **Do** gate movement (translate, bob, draw, reveal) behind reduced-motion; colour changes and the 0.96 press stay.

### Don't:
- **Don't** add shadows to flat cards, rows or inputs; only floating objects lift.
- **Don't** set body text in Highlighter Yellow, Volt Pen or Signal Cyan.
- **Don't** use Unbounded for Arabic text or mirror the TALOS wordmark.
- **Don't** show client logos, case studies, testimonials or contact details that have not been provided. Placeholder content stays off the home page and conversion moments; it may appear only on its own page (for example /work). Partner and client logos appear in their official colours, on light surfaces only, and always carry the brand's name as text or alt text.
- **Don't** introduce new hues; extend with tints of the existing palette.
- **Don't** copy another brand's style from `design-references/` directly.
