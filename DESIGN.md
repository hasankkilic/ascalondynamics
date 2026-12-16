---
name: Ascalon Dynamics
description: Sahadaki Yeni Göz. A light tactical HUD system for a field-driven defense technology company.
colors:
  tactical-orange: "#f97316"
  tactical-orange-bright: "#ff8a1f"
  tactical-orange-deep: "#b94700"
  tactical-orange-ink: "#c24400"
  field-white: "#ffffff"
  field-gray: "#f4f4f5"
  footer-gray: "#f1f2f3"
  ink: "#1c1d1f"
  ink-secondary: "#4c4e53"
  ink-muted: "#696b71"
  on-media: "#f5f5f5"
  media-night: "#0c0906"
  status-green: "#65d98b"
typography:
  display:
    fontFamily: "Orbitron, sans-serif"
    fontSize: "clamp(1.9rem, 5.6vw, 4.6rem)"
    fontWeight: 900
    lineHeight: 1.15
    letterSpacing: "clamp(0.06em, 1.2vw, 0.2em)"
  headline:
    fontFamily: "Orbitron, sans-serif"
    fontSize: "clamp(1.4rem, 3.2vw, 2.2rem)"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0.08em"
  title:
    fontFamily: "Orbitron, sans-serif"
    fontSize: "clamp(1.3rem, 2.4vw, 1.9rem)"
    fontWeight: 800
    letterSpacing: "0.06em"
  statement:
    fontFamily: "Space Grotesk, Inter, sans-serif"
    fontSize: "clamp(1.1rem, 2vw, 1.6rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(1rem, 1.5vw, 1.15rem)"
    fontWeight: 400
    lineHeight: 1.85
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
    lineHeight: 1.7
  nav:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 500
    letterSpacing: "0.04em"
  label:
    fontFamily: "Consolas, 'Courier New', monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    letterSpacing: "0.28em"
rounded:
  none: "0px"
  dot: "50%"
spacing:
  gutter: "clamp(20px, 5vw, 56px)"
  section: "clamp(56px, 8vw, 100px)"
  card: "clamp(24px, 3vw, 34px)"
  chip-gap: "8px"
  grid-gap: "20px"
components:
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.tactical-orange-ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    padding: "14px 32px"
  button-outline-hover:
    backgroundColor: "rgba(249, 115, 22, 0.12)"
  link-cta:
    textColor: "{colors.tactical-orange-ink}"
    typography: "{typography.nav}"
  input:
    backgroundColor: "rgba(255, 255, 255, 0.82)"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  feature-tag:
    textColor: "{colors.tactical-orange-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  hud-card:
    backgroundColor: "rgba(255, 255, 255, 0.82)"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.card}"
  mission-card:
    backgroundColor: "{colors.media-night}"
    textColor: "{colors.on-media}"
    rounded: "{rounded.none}"
    padding: "{spacing.card}"
  site-header:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.ink}"
    height: "84px"
---

# Design System: Ascalon Dynamics

## Overview

**Creative North Star: "The Field HUD"**

The site behaves like the operator's helmet display that UMAY promises: a clean, bright field of view in which only the things that matter get marked. White and near-white surfaces are the open sky. Tactical Orange is the overlay, used for targets, readouts, status, and calls to action. Corner brackets, monospaced data labels, signal dots, and scan-line sweeps borrow from heads-up displays, but they sit on a calm, legible page rather than on a dark console.

The real world enters through media. Hero videos, mission cards, and project imagery are dark, warm, cinematic windows (anthracite with an orange cast) cut into the white field, and white text appears only on top of them. This contrast between a light interface and dark footage of real hardware is the system's signature: interface is light, evidence is dark.

The system explicitly rejects the dark "gamer" military look: all-black backgrounds, neon green, camouflage, and game-UI chrome. HUD vocabulary is an accent on a readable page, never a costume.

**Key Characteristics:**
- Light field (white / #f4f4f5) with a single accent, Tactical Orange.
- Square geometry everywhere; the only round shapes are status dots.
- Orbitron in uppercase with wide tracking for names and headings; Inter for reading.
- Monospaced, letter-spaced HUD labels (`01 / PROBLEM`, `TESPİT: AKTİF RİSK`).
- Corner brackets and hairline borders instead of shadows.
- Dark cinematic media panels carry real footage of the products.

## Colors

One warm signal on a cool, neutral field; every orange pixel should mean something.

### Primary
- **Tactical Orange** (#f97316): The only accent hue. On light surfaces it is used only for non-text marks: CTA and tag borders, HUD corner brackets, dots, active states. On dark media it also colors text (6–7:1). Tints from 0.04 to 0.58 alpha (`rgba(249, 115, 22, α)`) form the borders (0.22 to 0.3 resting, 0.55 to 0.6 hover), focus fills (0.04), hover fills (0.12), and glows.
- **Tactical Orange Ink** (#c24400): The same hue, darkened for text on light surfaces: eyebrow labels, CTA text, feature tags, code names, the accent phrase in the value statement. It passes AA on every light surface (white 5.1:1, Field Gray 4.6:1, Footer Gray 4.55:1). Exposed as `--color-orange-ink` and through the semantic `--text-accent`, which dark media containers remap to #f97316.
- **Tactical Orange Bright** (#ff8a1f): Highlight variant for luminous details on dark media.
- **Tactical Orange Deep** (#b94700): The "danger / risk" variant. It marks the Problem card's brackets and risk states, so risk reads as a darker orange rather than a new red.

### Neutral
- **Field White** (#ffffff): Page and header background.
- **Field Gray** (#f4f4f5): Alternate section bands (intro, product family, fleet strip, featured UMAY, closing CTA) and select dropdowns.
- **Footer Gray** (#f1f2f3): Footer band.
- **Ink** (#1c1d1f): Headings and primary text.
- **Ink Secondary** (#4c4e53): Lead paragraphs and body copy.
- **Ink Muted** (#696b71): Spec labels, captions, placeholders. Darkened from #7a7c82 so it passes AA on every light surface (white 5.3:1, Field Gray 4.85:1, Footer Gray 4.75:1).
- **Hairline** (`rgba(0, 0, 0, 0.12)`): The default border and divider.
- **On-Media** (#f5f5f5): Text only on dark footage and overlays.
- **Media Night** (#0c0906): Warm near-black behind project and mission media; overlays fade to `rgba(8, 6, 4, 0.94)`.

### Status
- **Status Green** (#65d98b): Live or OK indicators only (status dots and their glow). Never used as a brand color.

### Named Rules
**The One Signal Rule.** Tactical Orange is the only accent hue. Risk uses the deep orange, not red, and green is reserved for tiny status dots.

**The Light Interface, Dark Evidence Rule.** Interface surfaces stay light. Dark surfaces exist only behind real footage or imagery, and On-Media text appears only there.

**The Ink on Light Rule.** Orange text on a light surface is always `--text-accent` (Tactical Orange Ink). #f97316 on white is 2.8:1 and never carries words there; dark containers (`.hero`, `.mission-card`, `.project-card-media`, `.gcs-hero`, `.ai-hero`…) remap `--text-accent` to #f97316. A new dark container must add itself to that list.

**The Legacy Alias Rule.** `src/style.css` keeps backward-compatible aliases whose names lie: `--accent-cyan` is Tactical Orange, `--surface-dark` is Field Gray, `--text-white` is Ink, `--accent-danger` is Tactical Orange Deep. New code uses the real names (`--color-orange`, `--bg-secondary`, `--text-primary`); never read an alias name as its literal color.

**The Honest Signal Rule.** HUD labels and dots name a category, never a state the site cannot verify. Words like CANLI, AKTİF, or ÇÖZÜLDÜ and blinking dots are reserved for a real, documented stage (for example "MVP TAMAMLANDI"); every other dot stays still.

## Typography

**Display Font:** Orbitron (Google Fonts, 700/800/900), always uppercase with positive tracking. It is the voice of names: the tagline, section titles, product code names, card titles.
**Statement Font:** Space Grotesk (600), used only for the value statement under the homepage hero tagline, set in sentence case with slight negative tracking so the core message reads as human prose, not as a readout.
**Body Font:** Inter (400/500/600) for all reading text, navigation, buttons, and form fields.
**Label Font:** Consolas / Courier New monospace for HUD data labels, kickers, tags, and status lines.

### Hierarchy
- **Display** (Orbitron 900, clamp(1.9rem → 4.6rem), line-height 1.15, tracking up to 0.2em, uppercase): Hero tagline over video, with `0 6px 40px rgba(0,0,0,0.55)` text shadow for legibility.
- **Headline** (Orbitron 800, clamp(1.4rem → 2.2rem), line-height 1.3, 0.08em, uppercase): Section titles.
- **Title** (Orbitron 800, clamp(1.3rem → 1.9rem), 0.06em, uppercase): Card and closing-section titles.
- **Statement** (Space Grotesk 600, clamp(1.1rem → 1.6rem), line-height 1.3, −0.01em, balanced wrap, On-Media with a soft dark text shadow): The single value proposition, set in the hero directly under the tagline. Its accent phrase uses `--text-accent`.
- **Lead** (Inter 400, clamp(1rem → 1.15rem), line-height 1.85, max 780px): Section intros.
- **Body** (Inter 400, 0.92rem, line-height 1.7): Card and detail text.
- **Nav / Button** (Inter 500–600, 0.85–0.92rem, 0.04–0.08em, uppercase): Navigation, CTAs, submit buttons.
- **Label** (Consolas, 0.68–0.72rem, 0.12–0.28em, uppercase): Eyebrows, kickers, tags, spec headers, often with a soft orange text glow.

### Named Rules
**The Readout Rule.** Uppercase and wide tracking belong to Orbitron names and monospace labels. Sentences (leads, body, the value statement) are never set in uppercase.

## Layout

- **Containers:** Content runs at max 1100px for most sections (1180px for wide grids, 1400px for the footer). Text columns cap at 760 to 860px.
- **Gutters:** Horizontal page padding is `clamp(20px, 5vw, 56px)` on every section, header, and footer.
- **Section rhythm:** Vertical padding is `clamp(56px, 8vw, 100px)` by default, and the closing sections stretch to `clamp(64px, 10vw, 130px)`. Sections alternate between Field White and Field Gray, separated by hairline borders.
- **Grids:** Two-column card grids (Problem / Solution, mission cards, vehicle entry and specs) collapse to one column at 760px. The fleet strip is a five-column grid that becomes a horizontal scroll-snap row below 1100px (cards min 220px, 74% wide on phones) so the next card always peeks in. Vehicle entries alternate image-left and image-right.
- **Header:** Fixed, 84px tall, white: logo left, uppercase nav centered by auto margins, then the header CTA and the EN switch on the right. A hamburger menu takes over at 1240px, the width where nav + CTA still fit on one line.
- **Breakpoints:** 1240 (header), 1180, 980, 900, 760 (primary), 640, 560, 480px. Treat 760px as the canonical mobile switch.
- **Small gaps:** 8px between chips and tags, 12 to 20px between grid items.

## Elevation & Depth

The system is flat. Depth comes from hairline borders, alternating gray bands, and dark media windows, not from cast shadows.

**Shadow Vocabulary**
- **Orange glow** (`0 0 40px rgba(249, 115, 22, 0.16)`): Hover and focus state of mission cards. Resting cards have no shadow.
- **HUD halo** (`0 0 30px rgba(249, 115, 22, 0.14)`): Hover on HUD cards.
- **Signal dot** (`0 0 6px rgba(249, 115, 22, 0.9)`): Eyebrow and category dots (static); green stage dots use `0 0 10–12px rgba(101, 217, 139, 0.7)`.
- **Text glow** (`text-shadow: 0 0 8px rgba(249, 115, 22, 0.5)`): Eyebrow labels and code names.

HUD cards also tilt toward the pointer (perspective 1000px, up to ±4°). The tilt is disabled for touch input and `prefers-reduced-motion`.

### Named Rules
**The Glow, Not Shadow Rule.** Elevation is signalled by light, never by a dark drop shadow: an orange glow, a brightened border, or a 4px lift.

## Shapes

- **Corners:** 0px everywhere: cards, buttons, inputs, tags, images, media frames. The only rounded shape is the 50% status dot.
- **Borders:** 1px hairlines (`rgba(0,0,0,0.12)`) on light surfaces and 1px orange tints on accented ones. Spec rows use a 1px dashed hairline.
- **Corner brackets:** 16px L-shaped brackets (1.5px, Tactical Orange at 0.75 opacity) sit on the top-left and bottom-right corners of HUD cards. They are the system's signature frame.
- **Scan lines and sweeps:** Thin orange gradients sweep vehicle visuals and HUD panels (suppressed under reduced motion).

### Named Rules
**The Square Frame Rule.** No border-radius on anything that frames content. If it needs emphasis, give it corner brackets, not rounding.

## Components

### Buttons
Outlined, square, and quiet until touched.
- **Outline button** (`final-cta-button`, `contact-submit`): Transparent background, 1px Tactical Orange border with Tactical Orange Ink text, Inter 600 uppercase (0.85–0.9rem, 0.06–0.08em), padding 14px 32px (12px 28px in forms), 0px radius. On hover, the fill becomes `rgba(249,115,22,0.12)` (0.25s ease). A trailing `→` arrow is aria-hidden.
- **Text CTA** (`featured-umay-cta`, `mission-card-cta`): `--text-accent` uppercase Inter 600 with an arrow and no border, used inside cards and sections.
- **Header CTA** (`header-cta`): The outline button at header scale (10px 18px, 0.82rem). It replaces the İletişim link in the desktop nav; the mobile menu keeps the link.
- **Hero CTA** (`hero-cta`): The outline button on dark media: 1px Tactical Orange border, On-Media text, a translucent dark fill (`rgba(8,6,4,0.45)`) for legibility over video, an orange arrow that nudges 3px on hover, and a fill of `rgba(249,115,22,0.22)` on hover.
- **One label for the primary action:** Header, hero, and closing CTAs all say "Görüşme Talep Et" / "Request a Meeting" and go to `/iletisim.html`.
- There is no filled primary button. Orange is always outline or text.

### Eyebrow Tag
The HUD label that introduces every section: a Consolas 0.72rem uppercase line with 0.28em tracking in Tactical Orange Ink with a soft glow, led by a static 6px orange dot. The dot is a marker, not a liveness signal, so it never blinks.

### HUD Card
The signature component (Problem / Solution panel). It has a translucent white body (`rgba(255,255,255,0.82)`) with a faint orange top wash, a 1px hairline, and orange corner brackets (deep orange on the Problem variant). Inside: a monospace header row holding a status with a dot and an index tag (`01 / PROBLEM`), an Orbitron title, body text, and a footer stat row (mono label left, bold orange value right). It tilts with the pointer and glows on hover.

### Mission Card
A dark media window on a light page. The full-bleed image (graded `grayscale(.15) brightness(.6) sepia(.12)`) sits under a warm gradient overlay fading to near-black. It has a 1px orange border at 0.22 alpha and min-height 420px; the content is bottom-aligned (mono head row, orange kicker, Orbitron title, On-Media body, orange text CTA). On hover it lifts 4px, the border goes to 0.6, the orange glow appears, and the image zooms to 1.06 and brightens. Focus shows a 2px orange outline with 4px offset. A `--wide` variant spans the full row. A `--still` variant (screenshots, renders) adds a dark top band to the overlay so the head row stays legible over busy UI imagery. Videos inside mission cards carry no `autoplay`; they play only while in view.

### Feature Tag
A square chip with a 1px orange border at 0.3 alpha, Tactical Orange Ink Consolas 0.72rem uppercase text, and 6px 12px padding, wrapped with 8px gaps. Used for vehicle highlights.

### Spec List
A two-column `dl` grid. Each spec is a muted Inter 0.78rem label above an Ink Inter 600 0.95rem value, separated by a dashed hairline. Vehicle code names above it use Orbitron 800 1.3rem in orange with a glow.

### Fleet Strip
The homepage proof row (`uav-lineup`): one white, square card per vehicle with a 4:3 photo, the code name in Orbitron 800 1.05rem `--text-accent`, the model in Ink Secondary, then a Spec List of exactly two föy values. Columns are fixed so vehicles compare at a glance: Havada Kalış and Faydalı Yük, with Azami Hız standing in where a föy has no payload (INTERCEPTOR). Every value is read from `src/data/vehicles.js`; none is typed into markup. Cards link to `/insansiz-araclar.html`; hover brightens the border and adds the HUD halo.

### Secondary Link
A quieter sibling of the Text CTA for optional paths (the UMAY simulator): Ink Secondary uppercase Inter 600 0.85rem with an orange underline (`--border-accent`, 5px offset), paired with a one-line note that labels what the destination is ("Simülasyon verisiyle çalışan konsept demosu.").

### Inputs
Full width, translucent white, with a 1px hairline, 0px radius, 12px 14px padding, and Inter 0.95rem. On focus, the outline is removed, the border turns Tactical Orange, and the fill becomes `rgba(249,115,22,0.04)`. Selects use a custom orange chevron. Validation messages are written to a polite live region.

### Navigation
The fixed white header has the logo and the "ASCALON DYNAMICS" wordmark on the left and uppercase Inter 500 links (0.92rem, 0.04em) with a 1px underline that grows from left on hover (0.25s). The current page link carries `aria-current="page"` and keeps its underline at full width (Tactical Orange Ink in the mobile menu). The EN language switch has a hairline border and inverts to Ink on hover and focus. The hamburger declares `aria-controls`; opening the menu moves focus to its first link, and Escape closes it and returns focus to the hamburger. The İletişim link is replaced on desktop by the header CTA. Below 1240px a hamburger opens a full menu (with İletişim) and locks body scroll.

### Media Hero
A full-viewport video that behaves as a fixed background with a dark cinematic overlay. On inner pages the Display tagline sits alone at 30% height. On the homepage a centered content block (tagline, statement, hero CTA) sits over a soft radial scrim (`rgba(8,6,4,0.5)` fading out by 70%) so text reads while the footage stays visible at the edges. The homepage hero is at least one screen tall (`100svh` minus the header) and grows with its content, so short landscape phones never clip the text. On phones and any portrait screen (≤760px or `orientation: portrait`) it stacks: the footage sits on top at full width in its own 16:9 ratio, never cropped (cropping would cut the radar and camera insets that carry the evidence), and the tagline, statement, and a full-width hero CTA (min 48px tall) follow on a dark band below. On the homepage, HUD overlays (radar, detection boxes) are part of the footage itself.

## Do's and Don'ts

### Do:
- **Do** keep every accent in Tactical Orange (#f97316) and its alpha tints. Use Tactical Orange Deep (#b94700) for risk.
- **Do** color orange text with `var(--text-accent)`, never with `--accent-cyan` or #f97316 directly.
- **Do** use 0px corners on every frame, and add 16px orange corner brackets when a panel needs emphasis.
- **Do** introduce sections with the monospace Eyebrow Tag (0.72rem, 0.28em, uppercase, orange dot).
- **Do** set names, code names, and section titles in uppercase Orbitron, and set all reading text in sentence case Inter.
- **Do** put real footage of the hardware in dark, warm-graded media windows with On-Media (#f5f5f5) text.
- **Do** keep `prefers-reduced-motion` fallbacks for every reveal, tilt, blink, sweep, and video (the hero pauses on its poster).
- **Do** keep functional labels at 0.75rem (12px) or larger, and rely on the base focus ring (2px Tactical Orange outline, 3px offset on every link and button) unless a component defines its own.
- **Do** label HUD status slots with categories (GİYİLEBİLİR SİSTEM, HAVA PLATFORMU, AR-GE), and keep `hud-blink` only for dots tied to a real, documented stage.
- **Do** use the real token names (`--color-orange`, `--bg-secondary`, `--text-primary`) in new CSS.

### Don't:
- **Don't** drift into the dark "gamer" military look: all-black pages, neon green, camouflage textures, or game-UI chrome.
- **Don't** add border-radius, pill buttons, or rounded cards.
- **Don't** use dark drop shadows for elevation; use the orange glow or a border change.
- **Don't** set text in #f97316 on a light surface; it fails WCAG AA (2.5–2.8:1).
- **Don't** introduce a second accent hue, red error colors, or use Status Green beyond tiny live indicators.
- **Don't** create filled orange buttons; CTAs are outline or text.
- **Don't** set body sentences or the value statement in uppercase or in Orbitron.
- **Don't** trust legacy alias names: `--accent-cyan` is orange and `--surface-dark` is light gray.
- **Don't** add text-only card grids to the homepage; a product earns its place with real footage, a real screenshot, or föy values.
- **Don't** use CANLI, AKTİF, ÇÖZÜLDÜ or similar status words, invented readouts ("GECİKME RİSKİ: YÜKSEK"), or blinking dots to imply that a system is live or deployed.
