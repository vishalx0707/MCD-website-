# McD Reimagined

A cinematic, scroll-driven reinterpretation of McDonald's digital experience with a premium, story-first presentation.

## Live Demo
https://mcd-website-sand.vercel.app/ (Vercel)

## Project Overview
McD Reimagined explores how motion, brand, and interaction can elevate a familiar global product into a refined digital experience.
The site prioritizes visual narrative over static layout, using animation and scroll interaction as the primary storytelling tools.

## Key Features
- Frame-accurate burger dismantling animation in the hero section
- Smooth scrolling with Lenis and GSAP ScrollTrigger synchronization
- Scroll-locked intro sequence for a controlled reveal
- Modular sections: order entry, mission, menu showcase, about, and taste metrics
- React Router pages: `/`, `/about`, `/menu`

## Animation and Interaction Workflow
- The hero uses a 40-frame JPG sequence stored in `public/burger-frames`
- Frames are preloaded and rendered to a canvas for smooth playback
- A GSAP timeline drives frame progression and UI timing
- Scroll is locked during the intro, then released for narrative flow
- The dismantling sequence is built from defined start and end states

## Design System
- Minimal palette with a black and white foundation
- Red and yellow used selectively for brand emphasis
- High contrast and generous whitespace to maintain a premium tone

## Tech Stack
- React
- Vite
- GSAP
- Lenis
- React Router
- HTML, CSS, JavaScript

## Project Structure
```
public/
  burger-frames/
  menu-items/
src/
  components/
  pages/
  styles/
```

## Getting Started
Prerequisite: Node.js 18+

```
npm install
npm run dev
```

## Build and Preview
```
npm run build
npm run preview
```

Output is generated in `dist/`.

## Credits
Designed and built by Vishal.

## Disclaimer
This project is a personal concept study and is not affiliated with McDonald's.
All brand names and logos are used for design exploration only.
Prices and taste metrics are fictional.
