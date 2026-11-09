# Reasons I Love You Implementation Plan

> **For agentic workers:** Implement task-by-task. Steps use checkbox syntax.

**Goal:** Replace the morning site with a Reasons I Love You world using her photos.

**Architecture:** Single-page multi-screen static site (`index.html` + `styles.css` + `script.js`), screen switching via `showScreen`, images in `moments/`.

**Tech Stack:** HTML, CSS, vanilla JS, Web Audio ambient toggle, Netlify static.

## Global Constraints

- Nicknames: kuchupuchu, Rasmalai, pyara sa bachaa
- Tone: deep + cute; no soft/beautiful/perfect spam
- Unlock love map after 4/6 hearts; all 5 photo cards browseable
- Mobile-first; flirty restart with confirm

---

### Task 1: Rebuild HTML screens

- [ ] Rewrite `index.html` with welcome → map → moments → letter → finale
- [ ] Wire photo cards to `moments/*.jpg`
- [ ] Keep music toggle + brand header

### Task 2: Styles for love map + photo cards

- [ ] Rewrite/adapt `styles.css` for map hearts, moment carousel/cards, letter, finale rain
- [ ] Preserve blue-pink theme and safe-area padding

### Task 3: Interactions

- [ ] Heart unlocks (4/6), moment navigation, envelope open, constellation/finale, restart reset
- [ ] Nickname rotation on welcome optional

### Task 4: Verify

- [ ] Smoke-check full path on narrow viewport
- [ ] Commit when user asks (or after build if they said ship)
