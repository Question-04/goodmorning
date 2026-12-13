# Birthday Eve for Navuu ♡

Handcrafted Birthday Eve experience (`/birthday-eve`) — celebration day **14 Dec 2026**, actual birthday **15 Dec 2026**.

## Local review

```bash
cd birthday-eve-app
npm install
npm run dev
```

Open [http://localhost:3000/birthday-eve](http://localhost:3000/birthday-eve)

## Optional music

Drop your audio file at:

`public/music/romantic.mp3`

The floating music button enables only after the file is present. Playback starts only on tap.

## Customise copy / photos / date

Edit `src/config/content.ts`.

## Deploy (Vercel)

1. Import the `birthday-eve-app` folder (or set Root Directory to `birthday-eve-app` if the Git repo is the parent).
2. Framework: Next.js — build command `npm run build`.
3. Do **not** push until you’ve reviewed locally.

## Routes

- `/` → redirects to `/birthday-eve`
- `/birthday-eve` → tonight’s surprise
- `/birthday` → placeholder for 15 Dec page
