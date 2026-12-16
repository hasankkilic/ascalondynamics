---
name: Ascalon Dynamics
description: Sahadaki Yeni Göz. A stone-and-blueprint field system for a field-driven defense technology company.
colors:
  blueprint-blue: "#2456d6"
  blueprint-ink: "#183c9c"
  night-blueprint: "#7a9cf0"
  field-stone: "#dfdedb"
  stone-surface: "#d3d2ce"
  ink: "#26251e"
  ink-secondary: "#4a4942"
  ink-muted: "#5a5850"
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
    fontSize: "0.95rem"
    fontWeight: 500
    letterSpacing: "0em"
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
  button-primary:
    backgroundColor: "{colors.blueprint-blue}"
    textColor: "#ffffff"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    height: "44px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.blueprint-ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.blueprint-ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    padding: "14px 32px"
  button-outline-hover:
    backgroundColor: "rgba(36, 86, 214, 0.12)"
  link-cta:
    textColor: "{colors.blueprint-ink}"
    typography: "{typography.nav}"
  input:
    backgroundColor: "rgba(223, 222, 219, 0.86)"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  feature-tag:
    textColor: "{colors.blueprint-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  hud-card:
    backgroundColor: "rgba(223, 222, 219, 0.86)"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.card}"
  mission-card:
    backgroundColor: "{colors.media-night}"
    textColor: "{colors.on-media}"
    rounded: "{rounded.none}"
    padding: "{spacing.card}"
  site-header:
    backgroundColor: "{colors.field-stone}"
    textColor: "{colors.ink}"
    height: "84px"
  nav-panel:
    backgroundColor: "{colors.field-stone}"
    textColor: "{colors.ink}"
    padding: "28px 56px 36px"
---

# Design System: Ascalon Dynamics

## Overview

**Creative North Star: "The Field Blueprint"**

The site reads like an engineering sheet laid out on a field table: a warm stone page on which only the things that matter are drawn in blueprint blue. The company turns an operational gap in the field into a working plan, and the interface wears that idea. Field Stone surfaces are the paper; Blueprint Blue is the drafting line, used for borders, markers, the current place in the menu, and the one filled call to action. Corner brackets, monospaced data labels, and signal dots keep the heads-up-display vocabulary of UMAY, but they sit on a calm, legible sheet rather than on a dark console.

The real world enters through media. Hero videos, mission cards, and project imagery are dark, warm, cinematic windows cut into the stone page, and light text appears only on top of them; there the blue turns to its night variant so it stays readable. The contrast between a light, drafted interface and dark footage of real hardware remains the system's signature: interface is paper, evidence is footage.

The system explicitly rejects the dark "gamer" military look: all-black pages, neon green, camouflage, and game-UI chrome. HUD and blueprint vocabulary are accents on a readable page, never a costume.

**Key Characteristics:**
- Warm stone field (#dfdedb / #d3d2ce) with a single accent family, Blueprint Blue.
- Square geometry everywhere; the only round shapes are status dots and the video play/pause control.
- Orbitron in uppercase with wide tracking for names and headings; Inter for reading and for the menu.
- Monospaced, letter-spaced HUD labels (`01 / PROBLEM`, `HEDEF PROTOTİP SÜRESİ`).
- Corner brackets and hairline borders instead of shadows.
- Dark cinematic media panels carry real footage of the products.

## Colors

One cool drafting signal on a warm stone field; every blue line should mean something.

### Primary
- **Blueprint Blue** (#2456d6): The only accent hue. On light surfaces it is used for non-text marks (borders, corner brackets, dots, the current-page underline) and as the fill of the one primary button, where white text reads at 6.2:1. As text on stone it is only 4.6:1, so words take Blueprint Ink instead. Tints from 0.04 to 0.9 alpha (`rgba(36, 86, 214, α)`) form the borders (0.22 to 0.3 resting, 0.55 to 0.6 hover), focus fills (0.04), hover fills (0.12 to 0.22), and glows.
- **Blueprint Ink** (#183c9c): The same hue, darkened for text and for the focus ring on light surfaces: eyebrow labels, CTA text, feature tags, code names, the panel title on hover. It reads 7.2:1 on Field Stone and 6.4:1 on Stone Surface. Exposed as `--color-orange-ink`, `--color-orange-dark`, `--focus-ring`, and through the semantic `--text-accent`. It is also the "risk" variant (the Problem card's brackets) and the primary button's hover fill.
- **Night Blueprint** (#7a9cf0): The accent text color on dark media (7.4:1 on Media Night). Dark media containers remap `--text-accent` to it, because Blueprint Blue on near-black falls to about 3.3:1.

### Neutral
- **Field Stone** (#dfdedb): Page, header, and Ürünler panel background.
- **Stone Surface** (#d3d2ce): Alternate section bands, footer band, and image placeholders.
- **Ink** (#26251e): Headings and primary text (11.4:1 on Field Stone).
- **Ink Secondary** (#4a4942): Lead paragraphs and body copy (6.7:1 on Field Stone, 6.0:1 on Stone Surface).
- **Ink Muted** (#5a5850): Spec labels, captions, panel sub-lines, placeholders (5.3:1 on Field Stone, 4.7:1 on Stone Surface).
- **Hairline** (`rgba(38, 37, 30, 0.14)`): The default border and divider.
- **On-Media** (#f5f5f5): Text only on dark footage and overlays.
- **Media Night** (#0c0906): Warm near-black behind project and mission media; overlays fade to `rgba(8, 6, 4, 0.94)`.

### Status
- **Status Green** (#65d98b): Live or OK indicators only (status dots and their glow). Never used as a brand color.

### Named Rules
**The One Signal Rule.** Blueprint Blue is the only accent hue. Risk uses Blueprint Ink, not red, and green is reserved for tiny status dots.

**The Light Interface, Dark Evidence Rule.** Interface surfaces stay on stone. Dark surfaces exist only behind real footage or imagery, and On-Media text appears only there.

**The Ink on Light Rule.** Blue text on a light surface is always `--text-accent` (Blueprint Ink). Blueprint Blue never carries words on stone except as a button fill; dark containers (`.hero`, `.mission-card`, `.swarm-media`, `.project-card-media`, `.film-dialog`, `.gcs-hero`, `.ai-hero`…) remap `--text-accent` to Night Blueprint. A new dark container must add itself to that list.

**The Legacy Alias Rule.** `src/style.css` keeps variable names whose words lie. The "orange" names now hold the blue family: `--color-orange` is Blueprint Blue, `--color-orange-ink` and `--color-orange-dark` are Blueprint Ink, `--color-orange-bright` is Night Blueprint. Older aliases still apply: `--accent-cyan` is Blueprint Blue, `--surface-dark` is Stone Surface, `--text-white` is Ink. Never read a variable name as its literal color.

**The Honest Signal Rule.** HUD labels and dots name a category, never a state the site cannot verify. Words like CANLI, AKTİF, or ÇÖZÜLDÜ and blinking dots are reserved for a real, documented stage (for example "MVP TAMAMLANDI"); every other dot stays still. Targets are labelled as targets ("HEDEF PROTOTİP SÜRESİ").

## Typography

**Display Font:** Orbitron (Google Fonts, 700/800/900), always uppercase with positive tracking. It is the voice of names: the tagline, the wordmark, section titles, product code names, card titles.
**Statement Font:** Space Grotesk (600), used only for the value statement under the homepage hero tagline, set in sentence case with slight negative tracking so the core message reads as human prose, not as a readout.
**Body Font:** Inter (400/500/600) for all reading text, the menu, buttons, and form fields.
**Label Font:** Consolas / Courier New monospace for HUD data labels, kickers, tags, and status lines.

### Hierarchy
- **Display** (Orbitron 900, clamp(1.9rem → 4.6rem), line-height 1.15, tracking up to 0.2em, uppercase): Hero tagline over video, with `0 6px 40px rgba(0,0,0,0.55)` text shadow for legibility.
- **Headline** (Orbitron 800, clamp(1.4rem → 2.2rem), line-height 1.3, 0.08em, uppercase): Section titles.
- **Title** (Orbitron 800, clamp(1.3rem → 1.9rem), 0.06em, uppercase): Card and closing-section titles.
- **Statement** (Space Grotesk 600, clamp(1.1rem → 1.6rem), line-height 1.3, −0.01em, balanced wrap, On-Media with a soft dark text shadow): The single value proposition, set in the hero directly under the tagline. Its accent phrase uses `--text-accent`.
- **Lead** (Inter 400, clamp(1rem → 1.15rem), line-height 1.85, max 780px): Section intros.
- **Body** (Inter 400, 0.92rem, line-height 1.7): Card and detail text.
- **Nav** (Inter 500, 0.95rem, no tracking, sentence case): Desktop menu links and the Ürünler trigger.
- **Button** (Inter 600, 0.85–0.9rem): The primary button in sentence case; outline CTAs and submit buttons keep uppercase with 0.06–0.08em.
- **Label** (Consolas, 0.72–0.75rem, 0.12–0.28em, uppercase): Eyebrows, kickers, tags, spec headers, often with a soft blue text glow.

### Named Rules
**The Readout Rule.** Uppercase and wide tracking belong to Orbitron names and monospace labels. Sentences (leads, body, the value statement) and the menu are never set in uppercase.

## Layout

- **Containers:** Content runs at max 1100px for most sections (1180px for wide grids, 1400px for the footer). Text columns cap at 760 to 860px. The Ürünler panel grid caps at 1100px.
- **Gutters:** Horizontal page padding is `clamp(20px, 5vw, 56px)` on every section, header, panel, and footer.
- **Section rhythm:** Vertical padding is `clamp(56px, 8vw, 100px)` by default, and the closing sections stretch to `clamp(64px, 10vw, 130px)`. Sections alternate between Field Stone and Stone Surface, separated by hairline borders.
- **Grids:** Two-column card grids (Problem / Solution, mission cards, vehicle entry and specs) collapse to one column at 760px. The fleet strip is a five-column grid that becomes a horizontal scroll-snap row below 1100px (cards min 220px, 74% wide on phones) so the next card always peeks in, with a position counter (`2 / 5`) under the row. The Ürünler panel is a three-column card grid.
- **Header:** Fixed, 84px tall, Field Stone: logo and wordmark left; Ana Sayfa, Ürünler and Ar-Ge centered by auto margins; then the EN switch and the primary button on the right. Below 1024px a hamburger takes over; between 761 and 1023px the primary button stays in the bar in a compact size.
- **Breakpoints:** 1180, 1100 (fleet strip), 1024 (header), 980, 900, 760 (primary), 640, 560, 480px. Treat 760px as the canonical mobile switch.
- **Small gaps:** 8px between chips and tags, 12 to 24px between grid items.

## Elevation & Depth

The system is flat. Depth comes from hairline borders, alternating stone bands, and dark media windows, not from cast shadows.

**Shadow Vocabulary**
- **Blue glow** (`0 0 40px rgba(36, 86, 214, 0.16)`): Hover and focus state of mission cards. Resting cards have no shadow.
- **HUD halo** (`0 0 30px rgba(36, 86, 214, 0.14)`): Hover on HUD cards and fleet cards; the Problem card uses `0 0 30px rgba(24, 60, 156, 0.15)`.
- **Signal dot** (`0 0 6px rgba(36, 86, 214, 0.9)`): Eyebrow and category dots (static); green stage dots use `0 0 10–12px rgba(101, 217, 139, 0.7)`.
- **Text glow** (`text-shadow: 0 0 8px rgba(36, 86, 214, 0.5)`): Eyebrow labels and code names.
- **Panel drop** (`0 24px 48px -32px rgba(38, 37, 30, 0.45)`): The one soft shadow, under the open Ürünler panel, to separate it from the page it covers.

HUD cards also tilt toward the pointer (perspective 1000px, up to ±4°). The tilt is disabled for touch input and `prefers-reduced-motion`.

### Named Rules
**The Glow, Not Shadow Rule.** Elevation is signalled by light, never by a dark drop shadow: a blue glow, a brightened border, or a 4px lift. The only exception is the overlay panel under the header.

## Shapes

- **Corners:** 0px everywhere: cards, buttons, inputs, tags, images, media frames, the Ürünler panel. The only rounded shapes are the 50% status dot and the circular video play/pause control.
- **Borders:** 1px hairlines (`rgba(38, 37, 30, 0.14)`) on light surfaces and 1px blue tints on accented ones. Spec rows use a 1px dashed hairline.
- **Corner brackets:** 16px L-shaped brackets (1.5px, Blueprint Blue at 0.75 opacity) sit on the top-left and bottom-right corners of HUD cards. They are the system's signature frame.
- **Scan lines and sweeps:** Thin blue gradients sweep vehicle visuals and HUD panels (suppressed under reduced motion).

### Named Rules
**The Square Frame Rule.** No border-radius on anything that frames content. If it needs emphasis, give it corner brackets, not rounding.

## Components

### Buttons
Square, with one filled button per view and everything else outlined or text.
- **Primary button** (`header-cta`): The only filled button. Blueprint Blue fill and border with white Inter 600 0.9rem sentence-case text, 44px tall, 0 20px padding, 0px radius. On hover the fill and border turn Blueprint Ink (0.2s). Between 761 and 1023px it shrinks to 40px tall, 0 14px, 0.82rem, and it stays in the bar next to the hamburger.
- **Outline button** (`final-cta-button`, `contact-submit`): Transparent background, 1px Blueprint Blue border with Blueprint Ink text, Inter 600 uppercase (0.85–0.9rem, 0.06–0.08em), padding 14px 32px (12px 28px in forms), 0px radius. On hover the fill becomes `rgba(36, 86, 214, 0.12)` (0.25s ease). A trailing `→` arrow is aria-hidden.
- **Text CTA** (`featured-umay-cta`, `mission-card-cta`): `--text-accent` uppercase Inter 600 with an arrow and no border, used inside cards and sections.
- **Hero CTA** (`hero-cta`): The outline button on dark media: 1px Blueprint Blue border, On-Media text, a translucent dark fill (`rgba(8,6,4,0.45)`) for legibility over video, an arrow that nudges 3px on hover, and on hover a fill of `rgba(36, 86, 214, 0.22)` with a Night Blueprint border.
- **Video control** (`hero-video-toggle`): A 44px circular play/pause button at the hero's lower right (at the video's lower right on phones), with a translucent dark fill (`rgba(8,6,4,0.6)`), a white 1px border at 0.45, and a white 14px icon. It updates its aria-label with the state and hides under reduced motion, where the video never plays.
- **One label for the primary action:** Header, hero, and closing CTAs all say "Görüşme Talep Et" / "Request a Meeting" and go to `/iletisim.html`.

### Eyebrow Tag
The HUD label that introduces every section: a Consolas 0.72rem uppercase line with 0.28em tracking in Blueprint Ink with a soft glow, led by a static 6px blue dot. The dot is a marker, not a liveness signal, so it never blinks.

### HUD Card
The signature component (Problem / Solution panel). It has a translucent stone body (`rgba(223, 222, 219, 0.86)`) with a faint blue top wash, a 1px hairline, and blue corner brackets (Blueprint Ink on the Problem variant). Inside: a monospace header row holding a status with a dot and an index tag (`01 / PROBLEM`), an Orbitron title, body text, and a footer stat row (mono label left, bold blue value right). It tilts with the pointer and glows on hover.

### Mission Card
A dark media window on a stone page. The full-bleed image or muted video sits under a warm gradient overlay that is dark at the top (0.78) for the head row, lighter through the middle, and near-black at the foot (0.94) for the text. It has a 1px blue border at 0.22 alpha and min-height 420px; the content is bottom-aligned (mono head row, Night Blueprint kicker, Orbitron title, On-Media body, text CTA). On hover it lifts 4px, the border goes to 0.6, the blue glow appears, and the image zooms to 1.06 and brightens. Focus shows a 2px Blueprint Ink outline with 4px offset. A `--wide` variant spans the full row. Card media are decorative (`alt=""`, `aria-hidden` on videos) and carry width and height; videos have no `autoplay` and play only while in view.

### Feature Tag
A square chip with a 1px blue border at 0.3 alpha, Blueprint Ink Consolas 0.72rem uppercase text, and 6px 12px padding, wrapped with 8px gaps. Used for vehicle highlights.

### Spec List
A two-column `dl` grid. Each spec is a muted Inter 0.78rem label above an Ink Inter 600 0.95rem value, separated by a dashed hairline. Vehicle code names above it use Orbitron 800 1.3rem in Blueprint Ink with a glow.

### Fleet Strip
The homepage proof row (`uav-lineup`): one square card per vehicle with a 4:3 photo (`alt=""`, since the card text names it), the code name in Orbitron 800 1.05rem `--text-accent`, the model in Ink Secondary, then a Spec List of exactly two föy values. Columns are fixed so vehicles compare at a glance: Havada Kalış and Faydalı Yük, with Azami Hız standing in where a föy has no payload (INTERCEPTOR). Every value is read from `src/data/vehicles.js`; none is typed into markup. Each card links to its own vehicle on `/insansiz-araclar.html#<id>`, and the vehicle page scrolls to it after rendering. Hover brightens the border and adds the HUD halo.

### Secondary Link
A quieter sibling of the Text CTA for optional paths (the UMAY simulator): Ink Secondary uppercase Inter 600 0.85rem with a blue underline (`--border-accent`, 5px offset), paired with a one-line note that labels what the destination is ("Simülasyon verisiyle çalışan konsept demosu.").

### Inputs
Full width, translucent stone, with a 1px hairline, 0px radius, 12px 14px padding, and Inter 0.95rem. On focus, the outline is removed, the border turns Blueprint Blue, and the fill becomes `rgba(36, 86, 214, 0.04)`. Selects use a custom blue chevron. Validation messages are written to a polite live region.

### Navigation
A calm, sentence-case menu on a Field Stone bar. The navy logo (`logo-navy-158.png`) and the Orbitron "ASCALON DYNAMICS" wordmark sit on the left. The desktop links (Inter 500 0.95rem) are Ana Sayfa, Ürünler, and Ar-Ge; a 2px line draws in from the left on hover (0.25s), and the current page keeps a 2px Blueprint Blue line. **Ürünler** is a button (`aria-expanded`, `aria-controls`) that opens a full-width panel under the header on hover (120ms intent) or click: three cards for Çevre Birimleri, UMAY, and Kontrol Arayüzü, each a 16:9 real image over the page name (Inter 600) and an existing site label in Ink Muted. Escape, a click outside, or focus leaving the panel closes it; on a product page the trigger carries the current-page line. The EN switch has a hairline border and inverts to Ink on hover and focus. Below 1024px the hamburger (a 44×44 hit area around 26×18 lines) opens a full-screen menu that lists the live site's links unchanged (including İletişim); opening it moves focus to the first link, and Escape closes it and returns focus. A skip link ("İçeriğe geç") is the first Tab stop on the homepage.

### Media Hero
A full-viewport video that behaves as a background with a dark cinematic overlay. On inner pages the Display tagline sits alone at 30% height. On the homepage a centered content block (tagline, statement, hero CTA) sits over a soft radial scrim (`rgba(8,6,4,0.5)` fading out by 70%) so text reads while the footage stays visible at the edges. The homepage video ships with `preload="none"` and no `autoplay`: script loads and starts it only when reduced motion is not requested, so the poster is the first paint and reduced-motion visitors never download the video. The hero is at least one screen tall (`100svh` minus the header) and grows with its content. On phones and any portrait screen (≤760px or `orientation: portrait`) it stacks: the footage sits on top at full width in its own 16:9 ratio, never cropped (cropping would cut the radar and camera insets that carry the evidence), and the tagline, statement, and a full-width hero CTA (min 48px tall) follow on a dark band below. HUD overlays (radar, detection boxes) are part of the footage itself.

## Do's and Don'ts

### Do:
- **Do** keep every accent in the Blueprint family: Blueprint Blue (#2456d6) for marks and the primary fill, Blueprint Ink (#183c9c) for text and risk on stone, Night Blueprint (#7a9cf0) for text on dark media.
- **Do** color accent text with `var(--text-accent)`, never with `--accent-cyan` or #2456d6 directly.
- **Do** use 0px corners on every frame, and add 16px blue corner brackets when a panel needs emphasis.
- **Do** introduce sections with the monospace Eyebrow Tag (0.72rem, 0.28em, uppercase, blue dot).
- **Do** set names, code names, and section titles in uppercase Orbitron, and set all reading text and the menu in sentence case Inter.
- **Do** put real footage of the hardware in dark, warm-graded media windows with On-Media (#f5f5f5) text.
- **Do** keep `prefers-reduced-motion` fallbacks for every reveal, tilt, blink, sweep, and video (the hero stays on its poster and never downloads the video).
- **Do** keep functional labels at 0.75rem (12px) or larger, tap targets at 44px, and rely on the base focus ring (2px Blueprint Ink `--focus-ring`, 3px offset on every link and button) unless a component defines its own.
- **Do** label HUD status slots with categories (GİYİLEBİLİR SİSTEM, HAVA PLATFORMU, AR-GE), and keep `hud-blink` only for dots tied to a real, documented stage.
- **Do** use the real token names (`--color-orange`, `--bg-secondary`, `--text-primary`, `--focus-ring`) in new CSS, remembering that the "orange" names hold blue values.

### Don't:
- **Don't** drift into the dark "gamer" military look: all-black pages, neon green, camouflage textures, or game-UI chrome.
- **Don't** add border-radius, pill buttons, or rounded cards.
- **Don't** use dark drop shadows for elevation; use the blue glow or a border change (the Ürünler panel is the one exception).
- **Don't** set text in #2456d6 on a stone surface (4.1–4.6:1); words take Blueprint Ink.
- **Don't** bring back Tactical Orange or introduce any second accent hue, red error colors, or Status Green beyond tiny live indicators.
- **Don't** add a second filled button to a view; the header's primary button is the only fill, every other CTA is outline or text.
- **Don't** set body sentences, the value statement, or the menu in uppercase or in Orbitron.
- **Don't** trust variable names: `--color-orange` and `--accent-cyan` are blue, and `--surface-dark` is light stone.
- **Don't** add text-only card grids to the homepage; a product earns its place with real footage, a real screenshot, or föy values.
- **Don't** use CANLI, AKTİF, ÇÖZÜLDÜ or similar status words, invented readouts ("GECİKME RİSKİ: YÜKSEK"), or blinking dots to imply that a system is live or deployed.
