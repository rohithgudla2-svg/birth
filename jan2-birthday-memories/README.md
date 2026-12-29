# Jan 2nd Birthday Scrapbook Website

A warm, Polaroid-style digital scrapbook built with plain HTML, CSS, and JavaScript — **zero build tools required**, ready to open right away and deploy free online in under 2 minutes.

## What's Inside
- **Secret Password Lock Screen** — warm diary-style lock card with a wax-seal padlock emblem, hint toggle, and show/hide password button (default password: `0102`).
- **Birthday Celebration Cover** — opens straight into *Happy Birthday* with confetti, drifting sparkles, stacked Polaroids, a handwritten sticky note, and an interactive **tap-to-blow-out birthday candle**.
- **Our Story Timeline** — alternating scrapbook milestones pinned with torn-edge washi tape.
- **Reasons I Adore You (Flip Cards)** — 6 tactile 3D flip cards revealing little love notes when tapped.
- **Polaroid Photo Gallery** — filterable by category, tilted Polaroid cards, and a full-screen Lightbox viewer with stories, keyboard arrows, and mobile swipe.
- **Interactive Love Letter Envelope** — tap the pulsing wax seal to open the envelope and unfold your birthday letter (with a "fold back" button to replay anytime).
- **Aesthetic Placeholders** — every image automatically shows a cozy illustrated card until you drop in your real photo.

---

## Step 1: Customize Your Names, Password, Stories & Letter
Open **`memories.js`** in any text editor. That's the **only** file you need to edit:
1. Update `herName`, `yourName`, `monogram`, and `birthdayDisplayDate`.
2. In `lockScreen`, change `password: "0102"` and `hint` to whatever secret password you want her to use (or set `enabled: false` to turn it off).
3. Edit the `timeline` milestones, `reasons` flip cards, `memories` gallery items, and `loveLetter` paragraphs.

## Step 2: Add Your Photos
Drop your photos into the **`photos/`** folder using the filenames listed in `photos/README.txt` (like `hero-01.jpg`, `timeline-01.jpg`, `memory-01.jpg`), or change the filenames inside `memories.js`.

## Step 3: Preview Locally
Double-click **`index.html`** to open it in your browser. Use the small **"Preview Jan 2 Reveal"** button in the bottom corner to test the birthday celebration, confetti, and candle wish!

## Step 4: Host Free Online (Send Her a Link)

### Easiest Option: Netlify Drop (Takes ~30 seconds)
1. Go to https://app.netlify.com/drop
2. Drag and drop the entire `jan2-birthday-memories` folder onto the page.
3. Netlify instantly gives you a live `https://...netlify.app` link to send her!

### Option 2: GitHub Pages
1. Create a new repository on GitHub and upload all files (including the `photos/` folder).
2. Go to **Settings → Pages → Branch: `main` / `/ (root)` → Save**.
3. Your site will be live at `https://yourusername.github.io/your-repo-name/`.

### Option 3: Vercel
1. Go to https://vercel.com, import the GitHub repo (or use `npx vercel` inside this folder).
2. Framework preset: **Other** (no build command needed) → **Deploy**.
