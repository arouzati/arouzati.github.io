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
      next: "A native iOS version.",
      screenshot: "images/zoor-today-v31.webp",
      // Hover or tap the phone and it clicks through these screens, starting from the screenshot above.
      // tap: where the finger lands on the screen before, in % from the left and top. show: the screen that opens.
      // Optional: hold (ms to stay), scroll (show is a tall image; bar is the tab bar that stays put).
      // A step with no show goes back to the first screen.
      tour: [
        { tap: [77.6, 48.8], show: "images/tour/zoor-run-start-v31.webp" },
        { show: "images/tour/zoor-run-v31.webp", hold: 2000 },
        {},
        { show: "images/tour/zoor-today-all-v31.webp", scroll: true, bar: "images/tour/zoor-today-bar-v31.webp" },
        { tap: [30.7, 95.7], show: "images/tour/zoor-train-v31.webp", scroll: true, bar: "images/tour/zoor-train-bar-v31.webp" },
        { tap: [50, 21.1], show: "images/tour/zoor-day-v31.webp" },
        { tap: [50, 86.4], show: "images/tour/zoor-workout-v31.webp" },
        { tap: [89.9, 50.4], show: "images/tour/zoor-logged-v31.webp", hold: 2400 },
        { tap: [11.5, 95.7] },
      ],
      screenshotAlt: "Zoor's Today screen on a phone: week 1 of 42, an easy 15 minute run with a gold Start button, 10 minutes of mobility, and this week's running.",
      links: [
        { label: "Open the app", url: "https://arouzati.github.io/lift-log/", primary: true },
        { label: "Source", url: "https://github.com/arouzati/lift-log" },
      ],
      // ── Its own page ──
      features: [
        "Lifting, cardio and mobility in one log, because the idea is balance across the three.",
        "Weights adjust from how hard each set felt (reps in reserve), set by set.",
        "A library of 108 exercises in 7 groups, plus your own.",
        "A Today screen with runs, mobility and a 42-week marathon block.",
        "A run-walk timer that beeps at each switch and keeps the screen awake.",
        "Levels for strength, cardio and mobility, in plain English.",
        "Works offline. Your data stays on your phone, and you can import from Hevy or Strong.",
      ],
      timeline: [
        { date: "2026-12-04", text: "First version, called Lift Log. Renamed Zoor the same day." },
        { date: "2026-12-05", text: "Rebuilt: dashboard, routine builder, progress charts, the exercise library and Levels." },
        { date: "2026-12-11", text: "Smarter progression from reps in reserve, and importing past workouts from CSV." },
        { date: "2026-12-16", text: "The Today screen, run and mobility logging, and the marathon block." },
        { date: "2026-12-17", text: "Run-walk timer and Apple Watch setup steps." },
      ],
      nextLong: "A native iPhone app, with Apple Health and the rest timer on your watch. Until then it installs to your home screen from the browser.",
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
      screenshot: "images/goftegoo-clips.webp",
      screenshotAlt: "Goftegoo's Clips tab on a phone: a Persian message shown in Persian script, Finglish and English, with a note explaining the idiom \"delam barat tang shode\", and a gold Tap to talk button.",
      tour: [
        { tap: [13.7, 96.1], show: "images/tour/goftegoo-live-0.webp", hold: 1300 },
        { tap: [50, 80.4], show: "images/tour/goftegoo-live-1.webp" },
        { show: "images/tour/goftegoo-live-2.webp" },
        { show: "images/tour/goftegoo-live-3.webp" },
        { show: "images/tour/goftegoo-live-4.webp" },
        { tap: [50, 80.4], show: "images/tour/goftegoo-live-5.webp", hold: 2000 },
        { tap: [62.1, 96.1], show: "images/tour/goftegoo-learn.webp" },
        { tap: [50, 31.4], show: "images/tour/goftegoo-flip.webp", hold: 2400 },
        { tap: [37.9, 96.1] },
      ],
      links: [
        { label: "Follow the build", url: "mailto:arouzati@gmail.com?subject=Goftegoo", primary: true },
      ],
      features: [
        "Live: put the phone between two people. Each line shows what was said, with the translation underneath.",
        "Clips: record, type or upload a voice note and get Persian script, Finglish and English.",
        "A short note when an idiom or taarof needs explaining.",
        "Zirnevis: live subtitles for a Chrome tab on a computer.",
        "Learn: save any line as a flashcard and practise it.",
        "Calls: talk phone to phone with live subtitles on both sides.",
      ],
      timeline: [
        { date: "2026-12-12", text: "First prototype: Persian and English clips, transcribed and translated." },
        { date: "2026-12-14", text: "Typed translation working on a real phone." },
        { date: "2026-12-15", text: "Live two-way conversation, Finglish, and a new two-voices icon." },
        { date: "2026-12-15", text: "Zirnevis subtitles, Learn flashcards and phone-to-phone Calls." },
      ],
      nextLong: "It's a prototype, and Live still needs testing in real conversations. Email me if your family would like to try it.",
    },
  ],

  // ── Selected GitHub projects: smaller cards ───────────────────────
  projects: [
    {
      name: "QuietSync",
      slug: "quietsync",
      status: "Experiment",
      what: "A Chrome extension that mutes streaming players during ads and unmutes when the show returns. Watch-together mode links play and pause across two computers.",
      forWho: "People who stream in Chrome.",
      statusNote: "Version 0.9 works on Netflix, Hulu, HBO Max, Prime Video and YouTube, picture-in-picture included. Ad muting on YouTube isn't checked yet.",
      next: "Watch together with two players, and check YouTube ad muting.",
      tech: ["JavaScript", "Chrome extension", "Cloudflare Worker"],
      url: "https://quietsync-relay.qs-watch.workers.dev/get",
      linkLabel: "Install QuietSync",
      // Optional: totals fetched in the visitor's browser and shown as a "Live" line. Hidden if it fails or is empty.
      liveStats: "https://quietsync-relay.qs-watch.workers.dev/stats",
      // Optional picture at the top of a project card. Leave image as "" for none.
      image: "",
      imageAlt: "QuietSync in December 2026: 214 ad breaks muted, 1 hour 47 minutes of quiet. Netflix 142, Hulu 36, YouTube 36.",
      features: [
        "Mutes the ad, then unmutes when the show comes back. It doesn't block, skip or hide anything.",
        "Works on Netflix, YouTube, Hulu, HBO Max and Prime Video.",
        "An AD badge in the toolbar you can see in fullscreen.",
        "Watch together: two people on two computers, play and pause linked, nobody pauses for the other's ads.",
        "End-to-end encrypted. The relay in the middle stores nothing.",
        "Picture-in-picture, and a card of how much quiet you got each month.",
      ],
      timeline: [
        { date: "2026-12-11", text: "First version: mutes Netflix while the ad counter shows." },
        { date: "2026-12-12", text: "Renamed QuietSync. Added YouTube, Hulu, HBO Max and Prime Video, then watch together." },
        { date: "2026-12-14", text: "End-to-end encryption, picture-in-picture and the stats card." },
        { date: "2026-12-15", text: "Version 0.9: a Netflix pilot for watch together, and an install page." },
      ],
      nextLong: "Watch together with two people on real sites, and checking ad muting on YouTube.",
    },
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
      "Shipping updates to Zoor.",
      "Building Goftegoo.",
      "Testing QuietSync watch-together.",
    ],
  },

  // ── Contact and social links ──────────────────────────────────────
  email: "arouzati@gmail.com",
  socials: [
    { label: "GitHub", handle: "arouzati", url: "https://github.com/arouzati" },
    { label: "X", handle: "@amiricle__", url: "https://x.com/amiricle__" },
    { label: "Instagram", handle: "@amiricle__", url: "https://www.instagram.com/amiricle__/" },
    { label: "Threads", handle: "@amiricle__", url: "https://www.threads.com/@amiricle__" },
  ],
};
