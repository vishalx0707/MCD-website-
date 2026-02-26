# AGENTS.md — AI Agent Workflow Template

## 1. Agent Overview
| Field              | Your Input                                                          |
|--------------------|---------------------------------------------------------------------|
| Agent Name         | BurgerMotion Agent                                                  |
| Agent Type         | Animation & Orchestration                                           |
| Primary Tool       | GSAP / Playwright                                                   |
| Gemini Model       | Gemini 3.1 Pro                                                      |
| Goal               | Synchronize burger ingredient layers with scroll progress.          |

## 2. Agent Type Templates
### Type B: Screenshot Comparison Agent
- **Step 1:** Render the burger animation.
- **Step 2:** Take screenshot at scroll-midpoint.
- **Step 3:** Compare with reference image spacing.
- **Step 4:** Adjust GSAP `y` and `rotation` values.

## 3. Automation Skills Checklist
- [x] Set up Lenis smooth scroll
- [x] Configure GSAP ScrollTrigger
- [ ] Automate image sequence playback
