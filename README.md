# LAHI — Website (`Lahi-web`)

Website for **LAHI** (*Every Family Has a Story / Bawat Pamilya ay May Kuwento*).

## Sections

1. **Hero Page** — Introduction, headline, and botanical archive plate (`welcome-hero.jpg`).
2. **About This Project** — Core philosophy (*Private by Default*, *People Are Not Accounts*, *Real Family Bonds*, *Uncertain Dates Welcome*) and privacy commitments.
3. **Features** — 8 capabilities including the Hourglass Tree, English & Filipino Kinship Finder, Approximate & Cited Dates, Memories & Timeline, Ancestral Hometowns Map, Gabay Family Assistant, Heritage Book & GEDCOM export, and Private QR Invites.
4. **Download APK & Step-by-Step Guide** — Direct Android download with device-specific install instructions (*Pixel / Stock Android*, *Samsung One UI*, *Xiaomi / POCO / OPPO*).
5. **FAQs** — Category-filtered and searchable Q&A accordion.
6. **Contact Us** — Direct email copy and interactive message composer (`mailto:`).

## Local Commands

```powershell
cd c:\Users\leigh\OneDrive\Desktop\Lahi-web
npm install
npm run dev
```

- Local dev server: `http://localhost:4321`
- Production build: `npm run build`
- Preview production build: `npm run preview`

## Bundling the Android APK

Place your built Android release file at `public/downloads/lahi-v1.0.0.apk` and run `npm run build` (or restart `npm run dev`). The site automatically detects the `.apk`, reads its file size, and activates the download button.
