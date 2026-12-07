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

<!-- impeccable:design-map -->
Name: Talos
Colors: primary: bronze #b8732e; secondary: volt #2f5bff; tertiary: marker #ffd23f; neutral: parchment #f6f4ef; primary: bronze-deep #8a5420; primary: bronze-light #e8b07a (+13 more in the sidecar)
Fonts: Unbounded (wordmark, display, headline, title); Inter (body-lg, body, nav); JetBrains Mono (micro, label); Caveat (hand)
Spacing: gutter-sm 24px, gutter-md 40px, gutter-lg 56px, section-sm 96px, section-lg 144px, container 1328px
Radius: md 6px, xl 16px, 2xl 18px, 3xl 24px, full 9999px
North Star: "The Bronze Guardian"
Rules:
- The Forged Fill Rule. White text never sits on Guardian Bronze.
- The Two Pens Rule. Volt Pen and Highlighter Yellow are marks, not surfaces.
- The Chapter Rule. Pages alternate parchment and night sections; two dark chapters never sit next to each other without a light one between, except the closing CTA running into the footer.
- The Arabic Equal Rule. On the Arabic site, display text switches to IBM Plex Sans Arabic at 700 with no negative tracking, because Unbounded has no Arabic glyphs.
- The One Hand Rule. Handwriting appears at most once per section, as a short aside.
- The Lifted Objects Rule. If it does not float, it does not cast a shadow.
Elevation:
- Float: 0 24px 40px -20px rgba(15,17,21,0.35)
- Float deep: 0 24px 40px -20px rgba(15,17,21,0.45)
- Bronze glow: 0 30px 40px -20px rgba(110,63,18,0.6)
- Nav rest / scrolled: 0 8px 24px -18px rgba(15,17,21,0.3)
- Ticket: 0 40px 80px -30px rgba(0,0,0,0.7)
- Paper edge: 0 1px 0 #e4e0d6
Don't:
- Don't add shadows to flat cards, rows or inputs; only floating objects lift.
- Don't set body text in Highlighter Yellow, Volt Pen or Signal Cyan.
- Don't use Unbounded for Arabic text or mirror the TALOS wordmark.
- Don't show client logos, case studies, testimonials or contact details that have not been provided; partner and client logos appear in their official colours, on light surfaces only.
- Don't introduce new hues; extend with tints of the existing palette.
- Don't copy another brand's style from `design-references/` directly.
Do:
- Do fill bronze surfaces that carry text with Forged Bronze (#8a5420), never Guardian Bronze.
- Do put a bronze-dot mono eyebrow above every section title.
- Do use scribbles sparingly: one or two per screen, on the words that matter.
- (+5 more)
Map: design-references/
Full: .impeccable/design-full.md (read a section when you need its detail)
