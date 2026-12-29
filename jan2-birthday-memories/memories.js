/**
 * =====================================================================
 *  SCRAPBOOK CONFIGURATION — EDIT THIS FILE TO PERSONALIZE EVERYTHING
 * =====================================================================
 *  1. Replace "My Love" and "Yours Always" with her name and your name.
 *  2. Change `password` in `lockScreen` to your own secret password.
 *  3. Drop your photos into the `photos/` folder using the filenames
 *     listed below (e.g., photos/memory-01.jpg) — or change the paths!
 *     Supported formats: .jpg, .jpeg, .png, .webp
 *  4. Any photo you haven't added yet will automatically show a pretty
 *     scrapbook placeholder until you drop the file in.
 */

window.SCRAPBOOK_CONFIG = {
  // --- Who this is for ---
  herName: "My Love",
  yourName: "Yours Always",
  monogram: "J2", // Small mark in the top bar (e.g., "A & R")
  birthdayDisplayDate: "January 2, 2027",

  // --- Secret Password Lock Screen ---
  // Note: Great as a cute surprise/privacy gate on static sites.
  // Change `password` to anything special (like her birthday or a pet name).
  lockScreen: {
    enabled: true,
    password: "0102", // Change this to your secret password!
    caseSensitive: false, // false means "Jan2" and "jan2" both work
    rememberSession: true, // Stays unlocked while the browser tab stays open
    stamp: "PRIVATE · JAN 02",
    title: "A Little Secret Scrapbook",
    subtitle: "Enter our secret password to open your birthday surprise.",
    placeholder: "Enter password...",
    buttonText: "Unlock Scrapbook",
    hint: "Our special date — January 2nd (0102)",
    errorMessage: "Oops, not quite! Try peeking at the hint below ♡",
  },

  // --- Hero (Opening Birthday Cover) ---
  stampTop: "JAN 02",
  stampBottom: "BIRTHDAY EDITION",
  heroEyebrow: "For the most special person in my life",
  birthdayTitle: "Happy Birthday,",
  birthdaySubtitle:
    "Every laugh, every late-night talk, every quiet moment that turned into my favorite memory — all wrapped up right here for you.",
  heroStickyNote: "Jan 2nd · My favorite day ♡",
  birthdayWishPrompt: "Tap the candle flame to make a wish",
  birthdayWishDone: "Wish sent into the stars ✨ Happy Birthday, my love.",

  // The overlapping Polaroids featured on the opening cover
  heroPolaroids: [
    {
      image: "photos/hero-01.jpeg",
      caption: "Still my favorite picture of us",
      date: "FOREVER AGO",
      motif: "hearts",
      palette: "blush",
    },
    {
      image: "photos/hero-02.jpg",
      caption: "The smile that started it all",
      date: "GOLDEN HOUR",
      motif: "sparkles",
      palette: "honey",
    },
  ],

  // --- Section 1: Our Story Timeline ---
  storySection: {
    eyebrow: "Chapter by chapter",
    title: "Our Story So Far",
    subtitle: "The milestones I keep replaying in my head like a favorite film.",
  },

  timeline: [
    {
      date: "THE BEGINNING",
      title: "The Day We First Met",
      location: "Where it all started",
      description:
        "I didn't know it yet, but that ordinary day was about to quietly change everything. One conversation turned into hours, and suddenly I couldn't stop smiling on the way home.",
      image: "photos/timeline-01.jpg",
      caption: "First hello",
      tape: "blush",
      motif: "coffee",
      palette: "cream",
    },
    {
      date: "FIRST ADVENTURE",
      title: "Our First Proper Date",
      location: "That cozy little spot",
      description:
        "Butterflies, way too much laughter, and the feeling that time somehow forgot to keep moving. I still remember every tiny detail — even what you wore.",
      image: "photos/timeline-02.jpeg",
      caption: "Best evening ever",
      tape: "sage",
      motif: "stars",
      palette: "sage",
    },
    {
      date: "A FAVORITE MEMORY",
      title: "The Trip We Still Talk About",
      location: "Somewhere unforgettable",
      description:
        "Wrong turns that led to the best views, singing way too loud, and realizing that home isn't really a place — it's wherever I'm standing next to you.",
      image: "photos/timeline-03.jpeg",
      caption: "Wish we could rewind",
      tape: "honey",
      motif: "compass",
      palette: "honey",
    },
    {
      date: "RIGHT NOW",
      title: "Still Falling For You",
      location: "Every single day",
      description:
        "Through every busy week and every quiet Sunday, you are still the best part of my day. And I can't wait to fill ten more scrapbooks with you.",
      image: "photos/timeline-04.jpeg",
      caption: "Here's to so many more",
      tape: "dusty",
      motif: "hearts",
      palette: "blush",
    },
  ],

  // --- Section 2: "Reasons I Love You" Flip Cards ---
  reasonsSection: {
    eyebrow: "Little love notes",
    title: "Reasons I Adore You",
    subtitle: "Tap each card to flip it over and read a note written just for you.",
  },

  reasons: [
    {
      number: "01",
      title: "Your Laugh",
      text: "The way your whole face lights up when something genuinely cracks you up is honestly my favorite sight in the world.",
      motif: "sparkles",
      tone: "blush",
    },
    {
      number: "02",
      title: "Your Warmth",
      text: "You make every room feel softer, safer, and kinder just by walking into it. People feel at home around you.",
      motif: "sun",
      tone: "honey",
    },
    {
      number: "03",
      title: "The Little Things",
      text: "You notice tiny details everyone else misses — and you care so deeply about the people you love.",
      motif: "leaf",
      tone: "sage",
    },
    {
      number: "04",
      title: "Late-Night Talks",
      text: "Whether we're laughing at nonsense or dreaming about the future, hours vanish like minutes when I'm talking to you.",
      motif: "stars",
      tone: "twilight",
    },
    {
      number: "05",
      title: "Your Strength",
      text: "Even on tough days, you keep going with grace and heart. I'm endlessly proud of the person you are.",
      motif: "compass",
      tone: "cream",
    },
    {
      number: "06",
      title: "Just Being You",
      text: "No filter, no pretending — just your goofy, brilliant, one-of-a-kind self. I fall for you all over again every day.",
      motif: "hearts",
      tone: "rose",
    },
  ],

  // --- Section 3: Polaroid Photo Gallery ---
  gallerySection: {
    eyebrow: "Snapshots & keepsakes",
    title: "Captured Moments",
    subtitle: "Click any Polaroid to flip closer and read the memory behind it.",
  },

  // Categories appear automatically as filter tabs!
  memories: [
    {
      image: "photos/memory-01.jpeg",
      caption: "That golden hour walk",
      story:
        "The sky turned the exact shade of peach and gold, and we stayed out until the streetlights flickered on. Replace this note with the real story behind this photo!",
      date: "SPRING",
      location: "Our favorite park",
      category: "Adventures",
      motif: "sun",
      palette: "honey",
    },
    {
      image: "photos/memory-02.jpeg",
      caption: "Coffee & endless talking",
      story:
        "Two cups of coffee that got completely cold because neither of us could stop telling stories. Honestly, my favorite kind of afternoon.",
      date: "WEEKEND",
      location: "Corner café",
      category: "Favorites",
      motif: "coffee",
      palette: "cream",
    },
    {
      image: "photos/memory-03.jpeg",
      caption: "Couldn't stop laughing here",
      story:
        "Whatever joke we made right before this shot, we still haven't recovered from it. Proof that we take zero serious photos together.",
      date: "SUMMER",
      location: "Right in the moment",
      category: "Silly Moments",
      motif: "sparkles",
      palette: "blush",
    },
    {
      image: "photos/memory-04.jpeg",
      caption: "Stargazing night",
      story:
        "Wrapped up against the chill, trying to remember the names of constellations and making up half of them instead.",
      date: "AUTUMN",
      location: "Under the sky",
      category: "Adventures",
      motif: "stars",
      palette: "twilight",
    },
    {
      image: "photos/memory-05.jpeg",
      caption: "Little everyday magic",
      story:
        "Not every favorite memory is a big vacation. Sometimes it's just groceries, music playing softly, and your hand in mine.",
      date: "EVERYDAY",
      location: "Just us two",
      category: "Favorites",
      motif: "leaf",
      palette: "sage",
    },
    {
      image: "photos/memory-06.jpeg",
      caption: "My favorite candid of you",
      story:
        "You didn't even know I was taking this picture, and it ended up being the one I look at whenever I miss you.",
      date: "TIMELESS",
      location: "In your element",
      category: "Favorites",
      motif: "camera",
      palette: "rose",
    },
    {
      image: "photos/memory-07.jpeg",
      caption: "Rainy day detour",
      story:
        "Got completely caught in the rain, found shelter under an awning, and turned it into one of the happiest accidents of the year.",
      date: "MONSOON",
      location: "Somewhere downtown",
      category: "Adventures",
      motif: "cloud",
      palette: "mist",
    },
    {
      image: "photos/memory-08.jpeg",
      caption: "Our goofy selfie tradition",
      story:
        "Rule #1: take one nice photo. Rule #2: take five ridiculous ones right after. Guess which ones I love more.",
      date: "ALWAYS",
      location: "Everywhere we go",
      category: "Silly Moments",
      motif: "hearts",
      palette: "blush",
    },
    {
      image: "photos/memory-09.jpeg",
      caption: "To our next chapter",
      story:
        "Here's to every photo we haven't taken yet, every city we haven't visited yet, and every birthday we get to celebrate together.",
      date: "JAN 02",
      location: "Right ahead of us",
      category: "Milestones",
      motif: "compass",
      palette: "honey",
    },
  ],

  // --- Section 4: Interactive Love Letter Envelope ---
  letterSection: {
    eyebrow: "Sealed just for you",
    title: "A Birthday Letter",
    subtitle: "Tap the wax seal below to open your letter.",
  },

  loveLetter: {
    toLabel: "My Love",
    date: "January 2, 2027",
    salutation: "Happy Birthday, my love,",
    paragraphs: [
      "I wanted to give you something you could keep forever — a quiet little corner of the internet filled with pieces of us, all the small moments that meant the world to me, and a reminder of just how deeply you are loved.",
      "Thank you for being my favorite person to laugh with, to plan adventures with, and to do absolutely nothing with. You have this effortless way of making ordinary days glow a little warmer just by being in them.",
      "As a brand-new year begins right alongside your birthday, my only wish for you is that it brings you every bit of joy, peace, and magic you so freely give to everyone around you. And I hope I get to be right beside you for every chapter of it.",
      "Here's to more late-night snacks, more songs on repeat, more Polaroids taped to the wall, and so many more Jan 2nds together.",
    ],
    closing: "With all my heart, always,",
    signature: "Yours Always",
    postscript: "P.S. Look at how far we've come — and we're only just getting started.",
  },

  // --- Footer ---
  footerNote: "Made with love for your birthday · January 2, 2027",
};
