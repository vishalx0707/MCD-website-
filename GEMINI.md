# GEMINI.md — Website Creation & Design Recreation Template

## 1. Project Setup

| Field               | Your Input                                                        |
|---------------------|-------------------------------------------------------------------|
| Project Name        | McD Reimagined                                                    |
| Mode                | Recreate from Reference Image (augen.pro)                        |
| Website Type        | Landing Page / Multi-page Site                                    |
| Gemini Model        | Gemini 3.1 Pro                                                    |
| Styling Approach    | Custom Design System (Vanilla CSS)                                |
| Deployment Target   | Netlify                                                           |

---

## 2. File Structure Template

```
/mcd-website/
├── index.html          # Main landing page (Burger Animation)
├── menu.html           # Menu page (Combos & Prices)
├── about.html          # Careers / About Us
├── contact.html        # Contact section
├── styles/
│   └── main.css        # Design System & Global Styles
├── scripts/
│   ├── main.js         # GSAP & Scroll Logic
│   └── lenis.js        # Smooth Scroll Config
├── assets/
│   └── burger/         # Exploded burger image sequence
└── GEMINI.md           # This file
```

---

## 3. Design System

### Colors

| Token            | Hex Value      | Usage                          |
|------------------|----------------|--------------------------------|
| Background       | `#ffffff`      | Page background (Clean White)  |
| Surface          | `#000000`      | Sections/Rectangles (Black)    |
| Primary Accent   | `#db0007`      | Brand Color (McDonald's Red)   |
| Secondary Accent | `#ffbc0d`      | Highlights (McDonald's Gold)   |
| Text Primary     | `#000000`      | Body text on White             |
| Text Contrast    | `#ffffff`      | Text on Black surfaces         |

### Typography

| Property          | Value                               |
|-------------------|-------------------------------------|
| Font Family       | PP Neue Montreal / Inter            |
| Weights Used      | 300, 350, 400, 600, 800 (Bold)      |
| Letter Spacing    | -0.04em (Extra Tight)               |
| Base Size         | 10px                                |

### Corner Radii

| Style         | Small   | Medium  | Large   |
|---------------|---------|---------|---------|
| Squared/Luxe  | `2px`   | `4px`   | `6px`   |

**Chosen style:** SQUARED

---

## 4. Page Structure Template

### Page 1: `index.html` — Home & Hero
1. **Hero Section** — Minimal nav, central idle burger.
2. **Scroll Animation** — Burger dismantles/explodes revealing ingredients.
3. **Pincode Entry** — Two black rectangular boxes (Online Delivery / Dine-in).
4. **Featured Menu** — Horizontal scroll of Big Mac/Happy Meal previews.
5. **Contact/Footer** — Minimalist corporate info and Jobs.

---
