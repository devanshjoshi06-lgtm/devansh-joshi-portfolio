# Devansh Joshi — A Visual Thinker (Portfolio)

A high-impact, tactile graphic design portfolio that blends **Haziq Qasmi's high-trust founder layout** with **Otis-inspired interactive physics, kinetic typography, and 3D cursor-tracking avatar animation**.

---

## Features

- **Centered 3D Avatar (Haziq Qasmi Hero Layout)**:
  - Your stylized 3D avatar is anchored bottom-center, breaking across the giant headline.
  - **Dynamic 60fps Eye Tracking**: The avatar's pupils continuously follow the cursor anywhere on screen with smooth lerp physics.
  - **Cross-Eyed Easter Egg**: Hovering over your nose makes the avatar playfully go cross-eyed!
  - **Natural Eyelid Blinking**: Automated organic blink cycles keep the character feeling alive while idle.
  - **3D Perspective Tilt**: Mouse movement tilts the avatar in 3D perspective (`rotateX`, `rotateY`).
  - **Spring Physics Pull / Tap Reaction**: Clicking triggers a playful jiggle bounce; dragging pulls your face like rubber with damped spring snap-back.
- **Kinetic Fitted Slab Headline (`useFitHeadline`)**:
  - Automatically measures the container width to fit *"Hey, I'm Devansh"* across the desktop viewport with a mustard highlighter stroke.
  - Moves in subtle opposite 3D mouse parallax behind your avatar for deep depth.
- **Haziq Qasmi-Inspired Trust & Conversion Architecture**:
  - **Live Availability Ribbon**: Real-time status indicator (`🟢 Booking Q1 Branding Projects`), location, and instant inquiry CTA.
  - **Quick Stats Counter**: Brand Systems (40+), Client Funding Raised ($22M+), Experience (5+ Years), Vector Precision (100%).
  - **Quick Answers for Clients**: Direct FAQ answering who you are, your turnaround time (2–4 weeks), and engagement process.
- **Editorial Press & Client Wordmarks**:
  - Contrasting typographic wordmarks set in *Instrument Serif*, *Unbounded*, *Satoshi*, and *JetBrains Mono*.
- **Selected Visual Systems & Case Studies**:
  - Interactive cards featuring branding, custom typography, 3D motion, packaging, and client impact statistics.
- **Interactive Ring Cursor**:
  - Inverted difference blend mode ring cursor that snaps and scales on click.
- **Full Light & Dark Theme**:
  - System default with instant toggle, persisted in `localStorage`.

---

## Getting Started

```bash
# Navigate to the portfolio folder
cd F:\Antigravity\devansh-joshi-portfolio

# Start the local development server
npm run dev

# Open http://localhost:5173 in your browser
```

---

## File Structure

- `src/components/HeroAvatar.tsx` — Centered avatar with layered pupil tracking, eyelid blink, 3D parallax, and spring physics.
- `src/components/Header.tsx` — Monogram logo, nav links, and light/dark theme switch.
- `src/components/QuickFacts.tsx` — Live status ribbon & quick metric cards.
- `src/components/AboutQuickAnswers.tsx` — Core design philosophy and FAQ grid.
- `src/components/ClientWordmarks.tsx` — Editorial client/outlet typography strip.
- `src/components/FeaturedWork.tsx` — Project showcase cards with deliverables and stats.
- `src/components/ContactSection.tsx` — Low-friction project inquiry form.
- `src/content.ts` — Central data store for bio, projects, services, and copy.
- `src/hooks.ts` — `useFitHeadline`, `useTheme`, and `useCursorParallax`.
- `public/avatar/avatar_cutout.webp` — Your clean transparent 3D avatar bust.
