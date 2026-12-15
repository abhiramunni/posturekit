# PostureKit — Sit Better, Stretch on Time

A friendly desk-posture companion that runs entirely in your browser.
Tap where it aches, fix your desk heights with a tape measure, take timed
stretch breaks, and keep a ten-second diary of how your body feels.

**Live:** https://abhiramunni.github.io/posturekit/

## Why it exists

Most desk aches are not caused by one bad chair. They come from a screen
that sits too low, a desk that fights your elbows, and — above all —
staying still for hours. PostureKit attacks all three in plain words:
a body map of gentle stretches, a desk-fit checker that turns four
measurements into exact fix-it advice, and a break rhythm you can
actually keep.

## Features

- **Cinematic intro** — spine dots align into place, tap to skip,
  quick version on return visits, plus a 3-tip welcome tour.
- **Body map** — five tappable zones (eyes, neck, shoulders, wrists,
  lower back) on an illustrated figure, each with three gentle
  stretches, plain-language instructions and durations. Tick stretches
  off as you do them; progress is saved per day.
- **Desk checker** — slide in your height, chair seat height, desk
  height, screen-top height and screen distance. PostureKit computes
  the heights your body wants (seat ≈ 26% of height, desk = seat + 25 cm,
  screen top = seat + 75 cm, distance 50–70 cm), scores your setup
  out of 100, and tells you exactly what to raise or lower, and by how
  much. Books and cushions count as furniture.
- **Break timer** — 20 / 30 / 45-minute sitting timer with a gentle
  chime, the 20-8-2 sit–stand–move rhythm explained, a 20-20-20 eye
  rule reminder, and a daily break counter with a goal of six.
- **Stretch routine builder** — pick 2, 4 or 8 minutes and get a
  balanced routine that rotates through all five zones, with a
  "build it differently" shuffle and one-tap mark-done.
- **How-it-feels diary** — log where it aches, how strongly (1–5) and
  what you were doing. The app surfaces your most-noted zone so you
  know where to start fixing. Two sample entries are included and can
  be removed in one tap.
- **Five-minute setup checklist** — six ordered checks, from feet-flat
  to everything-in-reach, with a progress bar.
- **Plain-words guides** — six honest answers: perfect posture myth,
  low laptop screens, expensive chairs, standing desks, burning eyes,
  and when to see a doctor instead.
- **Copy summary** and **two-tap erase** for everything stored.

## Design

Warm editorial palette — ivory paper, espresso ink, bronze, amber and
terracotta — with Fraunces display type and Inter for body text.
AI-generated warm-editorial photography with a slow Ken Burns drift.
The layout is a "clinic chart": a sticky side index beside a chart-like
main column, structurally different from the previous daily apps
(ChaiKit's counter, DonorKit's wizard, FrameKit's gallery studio).

## Tech

- One self-contained `index.html` — no backend, no signup, no build step.
- Vanilla HTML/CSS/JS. Google Fonts is the only external request besides
  the two local WebP photographs.
- All state lives in `localStorage` under `posturekit_v1`; nothing
  leaves the device.
- Headless QA with jsdom (`qa-test.js`) covers the intro, coach, body
  map, desk maths, timer, routine builder, diary, checklist, guides
  and erase flow.

## Running locally

Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## A note on health

PostureKit is a comfort companion, not medical advice. Gentle movement
helps most everyday desk stiffness, but sharp, spreading, numb or
persistent pain deserves a doctor or physiotherapist.

## License

MIT — see `LICENSE`.
