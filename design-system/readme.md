# Rebeca Design System

Design system for **Rebeca** — an independent graphic & digital designer (branding, UI/UX, web, editorial). The primary surface is her **portfolio website**: a showcase of projects, services, an about page and a contact/briefing form. Language of the product copy: **Brazilian Portuguese (pt-BR)**.

Art direction: **Neo-Brutalismo Retrô e Suave** — airy block architecture, tactile 2px ink outlines with hard offset shadows, generously rounded geometry, and a warm retro-contemporary palette of **Obsidian, Cream, Lavender, Lime and Cherry**.

## Sources
All provided as uploads (copied to `assets/`):
- `assets/logo.svg` — "logo rebeca obsidian.svg", the RA monogram.
- `assets/references/landing-blocks.jpg` — "Fitness Club UI/UX" (Pulse): airy flat color blocks, lavender/lime, stat banner, value cards with ↗ icons, newsletter block. → **block architecture**.
- `assets/references/landing-neobrutal.jpg` — "Dicas de design de Landing Page" (Blnke): pill nav w/ active pill, 2px outlines + hard shadows, logo strip capsule, dark section with lime highlight label. → **tactile outlines & contrast**.
- `assets/references/portfolio-folders.jpg` — "Ideias de Portfólio": folder-tab metaphor, heavy grotesk headline. → portfolio tone.
- `assets/references/folder-icons.jpg` — "Ícones de pastas": playful, rounded, tactile objects.
- `assets/references/shapes-grid.jpg` — "Desenho": flat color tiles with stars, asterisks, flowers → **graphic motifs**.
- The written brief (palette, type, spacing, shape, motion tokens) pasted by the user is the ground truth for all token values.

No codebase, Figma or existing product UI was provided; the UI kit is a designed portfolio site derived from the brief + references.

---

## Index
- `styles.css` — entry point (imports only). Consumers link this one file.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `shape.css`, `motion.css`, `base.css`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Shape, Motion, Brand).
- `components/` — React primitives (see list below), one `@dsCard` per folder.
- `ui_kits/portfolio/` — interactive portfolio website (Home, Projetos, Projeto, Sobre, Contato).
- `assets/` — `logo.svg`, `references/*.jpg` (moodboard).
- `SKILL.md` — Agent-Skill entry point.
- `thumbnail.html` — project tile.

## Components
- **brand/** — `Icon` (Lucide wrapper), `Logo`
- **actions/** — `Button`, `IconButton`
- **forms/** — `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`
- **surfaces/** — `Card`, `Dialog`
- **feedback/** — `Badge`, `Tag`, `Toast`, `Tooltip`
- **navigation/** — `Tabs`, `NavBar`

No source defined a component inventory, so this is a standard set sized for a portfolio/marketing site.
**Intentional additions:** `Icon` (wraps Lucide so every icon shares the 2px stroke), `Logo` (consistent mark sizing), `NavBar` (the floating pill nav is the signature pattern of both landing references), `Textarea` (briefing form).

## UI kits
- `ui_kits/portfolio/index.html` — click-through site: nav between pages, filter projects with Tabs, open a project, submit the contact form (validation → Dialog), subscribe to newsletter.

---

## CONTENT FUNDAMENTALS
- **Language:** pt-BR. Warm, first-person singular — Rebeca speaks as herself ("Eu crio…", "Sou a Rebeca"), addresses the reader as **você**.
- **Tone:** confident and light, never corporate. Short sentences, a touch of play ("Sem spam, prometo."). Avoid jargon and buzzwords ("soluções 360°", "sinergia").
- **Casing:** Sentence case everywhere — headlines, buttons, nav ("Vamos conversar", "Ver projetos"). Never Title Case Every Word (unlike the Blnke reference). ALL CAPS only for tiny captions if at all.
- **CTAs:** verbs, inviting & conversational: "Vamos conversar", "Começar um projeto", "Ver todos os projetos", "Enviar mensagem". One Cherry CTA per view.
- **Headlines:** 3–8 words, may highlight one word with a Lime marker block or Cherry color: "Design com cor, **forma** e personalidade."
- **Numbers:** short and human: "40+ marcas", "7 anos de estrada", "Respondo em até 2 dias úteis".
- **Emoji:** not used. Decorative energy comes from shapes (sparkles, asterisks, flowers), not emoji. Arrows (→ ↗) appear as icons, not typed characters.
- Examples: "Do primeiro rascunho ao sistema completo, sempre com respiro e cor." · "Tem um projeto em mente? Vamos criar junto." · "Uma vez por mês. Sem spam, prometo."

## VISUAL FOUNDATIONS
- **Palette:** Cream `#FFF6EE` page; Obsidian `#262628` ink for text, borders, hard shadows and dark bands; Lavender `#C6C2F2` primary blocks/active states; Lime `#D6DC82` stats, highlights, shadows on dark; Cherry `#D86072` CTAs & attention. Secondary text `#57575C`. Derived "-deep" tints only for hover/pressed fills.
- **Contrast rule:** Obsidian text on Cream/Lavender/Lime/White. On Obsidian or Cherry: Cream text, Lime/Lavender details.
- **Type:** Plus Jakarta Sans (600/700/800) for display & headings, tight negative tracking (-0.03 → -0.01em). DM Sans (400/500/700) for body/UI. Body 16/1.6, lead 18/1.55. Labels 14px medium; captions 12px with +0.02em.
- **Layout:** 1240 max container, 12-col/24px gutter, 32px side margin (mobile 4-col/16/20). Section padding 112px desktop / 80px mobile; 48px between section title and grid. Lots of Cream breathing room so colored blocks dominate.
- **Blocks vs objects:** big colored blocks (Lavender/Lime/Cherry/Obsidian) are **flat** — no border, no shadow. Interactive or "object" elements (buttons, nav, inputs, white/cream cards, logo strip, floating badges) get **2px Obsidian border + hard offset shadow** (3px small / 6px medium). On Obsidian sections the shadow becomes Lime.
- **Corner radii:** 16 (inputs, thumbnails), 28 (cards), 40 (banners, section containers, footer), pill (buttons, nav, tags, badges). Nothing is square-cornered.
- **Backgrounds:** solid flat color only. No gradients, no textures, no blur. Imagery sits inside rounded, outlined frames, often on a colored block (photo on Lavender/Lime panel). Organic wave/blob shapes may sit behind content in a tint of the block color.
- **Graphic motifs:** 4-point sparkles, asterisks, starbursts, flowers — flat solid fills, scattered at block corners, rotating slowly (20s linear). A Lime "marker" label behind a key phrase. Hand-drawn arrows from the references are welcome as illustration assets.
- **Imagery vibe:** warm, bright, natural light; people and work shots; no B&W, no heavy grain. Placeholders in this kit are striped boxes to be replaced.
- **Hover:** tactile — element translates (-2,-2) and its hard shadow grows +2px. Text links underline → Cherry. Bare arrow icons rotate 45°. Tags lift 1px with a 2px shadow.
- **Press:** element sinks (2,2), shadow drops to 1px. No color flashes, no shrink.
- **Focus:** inputs lift 1px and gain a 3px hard shadow; keyboard focus ring 2px Cherry, 3px offset.
- **Motion:** scroll reveal opacity 0→1 + translateY(28px)→0, 500ms `cubic-bezier(0.22,1,0.36,1)`, 90ms stagger in grids. Spring `cubic-bezier(0.34,1.56,0.64,1)` 180ms for buttons/badges/toggles. Dark sections: inner cards scale 0.95→1. Parallax for background waves at 15–20%. Respect reduced-motion.
- **Transparency & blur:** essentially none. Only the modal backdrop uses Obsidian @55%.
- **Fixed elements:** floating pill navbar (sticky at top). Nothing else is fixed.
- **Cards:** colored = flat, radius 28, padding 32 (24 compact), title H3/H2 + ↗ icon top-right, motif bottom. White/Cream = 2px ink + 6px hard shadow.

## ICONOGRAPHY
- **System:** [Lucide](https://lucide.dev) via CDN (`lucide@0.469.0`), 2px stroke, round caps/joins — matches the 2px ink border. Use the `Icon` component (`<Icon name="arrow-up-right"/>`).
- **Common icons:** `arrow-up-right` (card links), `arrow-right` (CTAs), `mail`, `instagram`, `linkedin`, `dribbble`, `send`, `check`, `x`, `menu`, `pen-tool`, `palette`.
- **Icon containers:** circular 44px pills with ink border (+ hard shadow) or bare on colored cards.
- **Decorative shapes:** ⚠️ substitution — the brand's sparkles/asterisks/flowers (see `shapes-grid.jpg`) are currently rendered with filled Lucide glyphs (`sparkle`, `asterisk`, `flower`, `star`). Replace with proper brand shape SVGs when provided.
- **Emoji / unicode:** not used as icons.
- No icon font or sprite was provided.

## Logo
`assets/logo.svg` is the RA monogram in Obsidian. ⚠️ The SVG contains **live text** set in *ROYAL Hefana* and *Aesthetic* fonts (not outlined), so it renders with fallback fonts unless those are installed. An outlined version is needed. Use on Cream, Lavender or Lime; minimum height 32px.

## Fonts
Plus Jakarta Sans and DM Sans are loaded from Google Fonts (`tokens/fonts.css`), as specified in the brief — no binary files were provided. Fallback for headings: Outfit.
