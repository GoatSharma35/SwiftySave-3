# SwiftySave – Interactive First Aid App

A single-page, customer-friendly first aid reference with quick navigation and search. Rewritten from SwiftySave-2.

## Features

- **Emergency bar** – 911, Poison Control, and Share Location always visible at the top
- **Quick navigation** – Topic grid on home; sidebar menu; hash links (e.g. `#choking`, `#cpr`)
- **Smart search** – Type symptoms or topics; autocorrect for typos; instant results
- **Single-page app** – No full page reloads; smooth transitions between home and topics
- **Accessible** – Semantic HTML, ARIA, keyboard support, clear focus states
- **Responsive** – Works on mobile and desktop; large touch targets

## How to run locally

1. Open `index.html` in a browser, or
2. Serve the folder with any static server, e.g.:
   ```bash
   cd SwiftySave-App
   python3 -m http.server 8765
   ```
   Then open http://localhost:8765

## Deploy (redeploy)

**Vercel** (recommended; original SwiftySave-2 used Vercel):

1. Install Vercel CLI: `npm i -g vercel`
2. From this folder: `cd SwiftySave-App && vercel` (preview) or `vercel --prod` (production)
3. Or connect the repo at [vercel.com](https://vercel.com) and set the root to `SwiftySave-App`

**Netlify:** Drag the `SwiftySave-App` folder to [app.netlify.com/drop](https://app.netlify.com/drop), or connect the repo and set publish directory to `SwiftySave-App`.

## Structure

- `index.html` – Layout, emergency bar, header, search, nav drawer, main content area
- `styles.css` – Theming (CSS variables), layout, components
- `config.js` – **Configuration and content**: `window.SwiftySaveConfig` with `topics` array and options (search min length, autocorrect threshold, copy strings, etc.). Edit this to add topics or change behavior.
- `app.js` – **Executable logic only**: hash routing, search (with Levenshtein autocorrect), share location, menu, DOM updates. Loaded after `config.js`.

## Topics included

First Aid Supplies, Cuts, Burns, Sprains, Fractures, Choking, Nosebleeds, Eye Injuries, Insect Bites, CPR, Anaphylaxis, Breathing Problems, Poisoning, Heat & Cold, Medical Profile.
