# Reasons I Love You — Design Spec

**Date:** 2026-11-09  
**Site:** Replace current Good Morning flow with a new love-map experience for Rasmalai.

## Goal

Make her feel deeply loved and happily immersed — mix of deep romance + cute playfulness, nicknames throughout, real “us” photos.

## Tone & nicknames

- Lead with **I love you so much** / you matter / you’re mine in a warm way.
- Avoid stacking soft / beautiful / perfect.
- Nicknames (rotate): my kuchupuchu, my Rasmalai, my pyara sa bachaa (and close variants).

## Visual

- Soft blue + light pink, clouds, hearts, gentle motion.
- Phone-first; same static HTML/CSS/JS stack.
- Optional ambient music toggle.

## Screens

1. **Welcome** — nickname greeting, “this whole place is for you”, CTA Enter my heart.
2. **Love map** — 6 glowing hearts; tap to reveal reasons; unlock after 4 opened.
3. **Us moments** — 5 photo cards with short captions (her photos).
4. **Love letter** — sealed envelope → handwritten-style “I love you so much” letter.
5. **Finale** — nickname rain + clear love line + flirty restart confirm.

## Photo cards (`moments/`)

| File | Caption vibe |
|------|----------------|
| `01-close.jpg` | Close / cheek kiss night moment |
| `02-hands.jpg` | Holding hands at the table |
| `03-cafe.jpg` | Silly happy selfie together |
| `04-hearts.jpg` | Hearts filter close selfie |
| `05-green.jpg` | Outdoor smile, heads together |

## Restart

Show flirty line first, then **Yesss** confirm — do not auto-restart.

## Out of scope

No backend, no auth, no separate morning/night modes in this build.
