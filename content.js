// ─────────────────────────────────────────────────────────────────────
//  SITE CONTENT
//  This is the only file you need to edit to update the site.
//  Change the text between the quotes, save, commit. That's it.
//
//  Tips
//  • Keep the commas at the end of each line and each { } block.
//  • To add an app or project, copy a whole { ... } block, paste it
//    below the last one, and change the text.
//  • Screenshots go in the images/ folder. Leave screenshot as ""
//    and the card shows a "Screenshot coming" placeholder instead.
//  • No screenshot yet? Give the app an icon instead: icon: "images/name.svg" and iconAlt: "…".
//  • status must be one of: "Live", "In development", "Beta",
//    "Experiment", "Archived"
// ─────────────────────────────────────────────────────────────────────

window.SITE = {

  // ── Featured apps: the big cards ──────────────────────────────────
  apps: [
    {
      name: "Zoor",
      slug: "zoor",                       // its page lives at /apps/zoor/
      nameFa: "زور",
      meaning: "Zoor means strength. The name comes from the zurkhaneh, the Persian house of strength.",
      subtitle: "House of Strength",
      status: "Live",
      what: "One fast place to log a full gym session: lifting, cardio and mobility.",
      forWho: "People who want their whole workout in one log.",
      next: "An iPhone app. I'm building it now.",
      screenshot: "images/zoor-today-v45.webp",
      // Hover or tap the phone and it clicks through these screens, starting from the screenshot above.
      // tap: where the finger lands on the screen before, in % from the left and top. show: the screen that opens.
      // Optional: hold (ms to stay), scroll (show is a tall image; bar is the tab bar that stays put).
      // A step with no show goes back to the first screen.
      tour: [
        { tap: [77.6, 48.8], show: "images/tour/zoor-run-start-v45.webp" },
        { show: "images/tour/zoor-run-v45.webp", hold: 2000 },
        {},
        { show: "images/tour/zoor-week-v45.webp", scroll: true, bar: "images/tour/zoor-bar-v45.webp" },
        { tap: [30.7, 95.7], show: "images/tour/zoor-train-v45.webp" },
        { tap: [50, 35], show: "images/tour/zoor-day-v45.webp" },
        { tap: [50, 86.4], show: "images/tour/zoor-workout-v45.webp" },
        { tap: [89.9, 52.5], show: "images/tour/zoor-logged-v45.webp", hold: 2000 },
        { tap: [88.5, 95.7], show: "images/tour/zoor-more-v45.webp", hold: 1100 },
        { tap: [50, 20.3], show: "images/tour/zoor-plan-v45.webp", hold: 2400 },
        { tap: [11.5, 95.7] },
      ],
      screenshotAlt: "Zoor's Today screen on a phone: an easy 15 minute run with a gold Start button, and the Full body B lift under it.",
      links: [
        { label: "Open the app", url: "https://arouzati.github.io/lift-log/", primary: true },
        { label: "Instagram", url: "https://www.instagram.com/zoor_app/" },
      ],
      // ── Its own page ──
      features: [
        "Lifting, cardio and mobility in one log, because the idea is balance across the three.",
        "Setup builds a plan around your time, your race and any areas to protect.",
        "Weights adjust from how hard each set felt (reps in reserve), set by set.",
        "A library of 109 exercises in 7 groups, plus your own.",
        "Today opens on that day's run or lift, with one Start button, and follows a 42-week marathon block.",
        "Your week at a glance: lifting, running and mobility as rings, bars, badges or one score.",
        "A run-walk timer that beeps at each switch and keeps the screen awake.",
        "A month calendar of everything you've logged.",
        "Levels for strength, cardio and mobility, in plain English.",
        "Works offline. Your data stays on your phone, and you can import from Hevy or Strong.",
      ],
      timeline: [
        { date: "2026-12-04", text: "First version, called Lift Log. Renamed Zoor the same day." },
        { date: "2026-12-05", text: "Rebuilt: dashboard, routine builder, progress charts, the exercise library and Levels." },
        { date: "2026-12-11", text: "Smarter progression from reps in reserve, and importing past workouts from CSV." },
        { date: "2026-12-16", text: "The Today screen, run and mobility logging, and the marathon block." },
        { date: "2026-12-17", text: "Run-walk timer and Apple Watch setup steps." },
        { date: "2026-12-25", text: "Guided setup, your own plan, exercise swaps and a month calendar." },
        { date: "2026-12-29", text: "A new Today screen, weekly rings, colour sets, a simpler run log and first-day tips." },
      ],
      nextLong: "I'm building the iPhone app now. It reads workouts from Apple Health and sends run-walks to your Apple Watch. Until it's out, Zoor installs to your home screen from the browser.",
    },
    {
      name: "Goftegoo",
      slug: "goftegoo",
      nameFa: "گفتگو",
      meaning: "Goftegoo means conversation.",
      subtitle: "Persian ⇄ English, live",
      status: "In development",
      what: "Live Persian–English transcription and translation, so family conversations across languages are easier to follow.",
      forWho: "Families who move between Persian and English.",
      note: "It records only with everyone's explicit consent.",
      next: "Not public yet. Email me to hear when it's ready.",
      screenshot: "images/goftegoo-clips-v31.webp",
      screenshotAlt: "Goftegoo's Clips tab on a phone: a Persian message shown in Persian script, Finglish and English, with a note explaining the idiom \"delam barat tang shode\", and a gold Tap to talk button.",
      tour: [
        { tap: [13.7, 96.1], show: "images/tour/goftegoo-live0-v31.webp", hold: 1100 },
        { tap: [50, 80.4], show: "images/tour/goftegoo-ask1-v31.webp", hold: 2000 },
        { tap: [50, 85.4], show: "images/tour/goftegoo-ask2-v31.webp", hold: 2000 },
        { tap: [50, 87], show: "images/tour/goftegoo-live1-v31.webp" },
        { show: "images/tour/goftegoo-live2-v31.webp" },
        { show: "images/tour/goftegoo-live3-v31.webp" },
        { show: "images/tour/goftegoo-live4-v31.webp" },
        { tap: [50, 80.4], show: "images/tour/goftegoo-live5-v31.webp", hold: 2600 },
        { tap: [62.1, 96.1], show: "images/tour/goftegoo-learn-v31.webp" },
        { tap: [50, 31.4], show: "images/tour/goftegoo-flip-v31.webp", hold: 2400 },
        { tap: [37.9, 96.1] },
      ],
      links: [
        { label: "Follow the build", url: "mailto:arouzati@gmail.com?subject=Goftegoo", primary: true },
      ],
      features: [
        "Live: put the phone between two people. Each line shows what was said, with the translation underneath.",
        "Clips: record, type or upload a voice note and get Persian script, Finglish and English.",
        "A short note when an idiom or taarof needs explaining.",
        "Cultural notes and a short lesson after each conversation.",
        "Everyone is asked for consent before recording, in person and on calls.",
        "Zirnevis: live subtitles for a Chrome tab on a computer.",
        "Learn: save any line as a flashcard and practise it.",
        "Calls: talk phone to phone with live subtitles on both sides.",
      ],
      timeline: [
        { date: "2026-12-12", text: "First prototype: Persian and English clips, transcribed and translated." },
        { date: "2026-12-14", text: "Typed translation working on a real phone." },
        { date: "2026-12-15", text: "Live two-way conversation, Finglish, and a new two-voices icon." },
        { date: "2026-12-15", text: "Zirnevis subtitles, Learn flashcards and phone-to-phone Calls." },
        { date: "2026-12-24", text: "Cultural notes, automatic lessons and consent cards." },
      ],
      nextLong: "It's a prototype, and Live still needs testing in real conversations. Email me if your family would like to try it.",
    },
    {
      name: "Good Minute",
      slug: "good-minute",
      subtitle: "A short daily puzzle",
      status: "In development",
      what: "A daily puzzle game for iPhone. Its ads will help raise money for charity.",
      forWho: "Anyone with a minute to spare.",
      next: "Picking which puzzle to keep.",
      screenshot: "images/good-minute-seating-v1.webp",
      screenshotAlt: "Good Minute's Seating puzzle on a phone: Fay, Ben and Eli are at a table for six, and four clues below say where Ana, Cleo and Dev can go.",
      tour: [
        { tap: [11.4, 52.1], show: "images/tour/good-minute-seat1-v1.webp", hold: 900 },
        { tap: [49.9, 38.2], show: "images/tour/good-minute-seat2-v1.webp" },
        { tap: [11.4, 52.1], show: "images/tour/good-minute-seat3-v1.webp", hold: 900 },
        { tap: [22.6, 38.2], show: "images/tour/good-minute-seat4-v1.webp" },
        { tap: [11.4, 52.1], show: "images/tour/good-minute-seat5-v1.webp", hold: 900 },
        { tap: [22.6, 22.3], show: "images/tour/good-minute-seat6-v1.webp", hold: 2600 },
        {},
      ],
      links: [
        { label: "Follow the build", url: "mailto:arouzati@gmail.com?subject=Good%20Minute", primary: true },
      ],
      features: [
        "Three puzzles are being tested against each other.",
        "Seating: seat six guests at a table from a few clues.",
        "Pass One: each word hands a letter to the next, and every word has to become a new word.",
        "In Order: put five things in the right order, then see the source for each fact.",
        "One puzzle keeps your streak going. Anything more is optional.",
        "A missed day can use a streak freeze, and your total days played never goes down.",
      ],
      timeline: [
        { date: "2026-12-29", text: "First test build: three puzzles, streaks and freezes." },
        { date: "2026-12-30", text: "Named Good Minute, with a first icon." },
        { date: "2026-12-31", text: "A proper design, with three looks to choose from." },
      ],
      nextLong: "It's an early test on my own phone, with no ads or donations yet. First I'm picking the puzzle people want to play again tomorrow. Email me if you'd like to try it.",
    },
  ],

  // ── Chrome extensions: their own section, shown with a small browser window ──
  extensions: [
    {
      name: "QuietSync",
      slug: "quietsync",
      status: "Live",
      what: "A Chrome extension that mutes streaming players during ads and unmutes when the show returns. Watch-together mode links play and pause across two computers.",
      forWho: "People who stream in Chrome.",
      statusNote: "Version 1.0 is out. It mutes ads on Netflix, Hulu, HBO Max and Prime Video, with picture-in-picture.",
      tech: ["JavaScript", "Chrome extension", "Cloudflare Worker"],
      url: "https://chromewebstore.google.com/detail/quietsync/fpleeijlgmpjhmdgkogiihconbclgcjl",
      linkLabel: "Add to Chrome",
      // Optional: a card of live totals, fetched in the visitor's browser. It stays hidden until there are
      // at least liveStatsFrom ad breaks. Preview it at http://localhost:8765/?stats=sample
      liveStats: "https://quietsync-relay.qs-watch.workers.dev/stats",
      liveStatsFrom: 50,
      features: [
        "Mutes the ad, then unmutes when the show comes back. It doesn't block, skip or hide anything.",
        "Mutes ads on Netflix, Hulu, HBO Max and Prime Video.",
        "An AD badge in the toolbar you can see in fullscreen.",
        "Watch together: two people on two computers, play and pause linked, each with their own ads.",
        "Watch together is end-to-end encrypted, so the relay in the middle can't read it.",
        "Picture-in-picture, and a card of how much quiet you got each month.",
      ],
      timeline: [
        { date: "2026-12-11", text: "First version: mutes Netflix while the ad counter shows." },
        { date: "2026-12-12", text: "Renamed QuietSync. Added Hulu, HBO Max and Prime Video, then watch together." },
        { date: "2026-12-14", text: "End-to-end encryption, picture-in-picture and the stats card." },
        { date: "2026-12-15", text: "Version 0.9: a Netflix pilot for watch together, and an install page." },
        { date: "2026-12-28", text: "Version 1.0: watch together stays in step more reliably, and invite links open the same episode." },
        { date: "2026-12-29", text: "Launched on the Chrome Web Store." },
      ],
    },
  ],

  // ── Selected GitHub projects: smaller cards ───────────────────────
  projects: [
    {
      name: "roku-ad-mute",
      status: "Experiment",
      what: "Mutes ads on my Roku TV.",
      forWho: "Roku TV watchers.",
      statusNote: "Works on HBO Max and Hulu, not on every streaming service yet.",
      next: "Try more services.",
      tech: ["Python"],
      url: "https://github.com/arouzati/roku-ad-mute",
    },
  ],

  // ── Now: what you're working on. Update by hand each month. ───────
  now: {
    updated: "December 2026",
    items: [
      "Building Zoor's iPhone app.",
      "Building Goftegoo.",
      "Testing puzzles for Good Minute.",
    ],
  },

  // ── Contact and social links ──────────────────────────────────────
  email: "arouzati@gmail.com",
  socials: [
    { label: "GitHub", handle: "arouzati", url: "https://github.com/arouzati" },
    { label: "X", handle: "@amiricle__", url: "https://x.com/amiricle__" },
    { label: "Instagram", handle: "@amiricle__", url: "https://www.instagram.com/amiricle__/" },
    { label: "Threads", handle: "@amiricle__", url: "https://www.threads.com/@amiricle__" },
    { label: "Zoor on Instagram", handle: "@zoor_app", url: "https://www.instagram.com/zoor_app/" },
    { label: "Buy me a coffee", handle: "rouzatiamir", url: "https://buymeacoffee.com/rouzatiamir" },
  ],
};
