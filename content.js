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
      subtitle: "House of Strength",
      status: "Live",
      what: "One fast place to log a full gym session: lifting, cardio and mobility.",
      forWho: "People who want their whole workout in one log.",
      next: "A native iOS version.",
      screenshot: "images/zoor-dashboard.jpg",
      screenshotAlt: "Zoor's dashboard on a phone: weekly targets for muscle groups, sets and exercises, and the next planned workout, Day A – Squat.",
      links: [
        { label: "Open the app", url: "https://arouzati.github.io/lift-log/", primary: true },
        { label: "Source", url: "https://github.com/arouzati/lift-log" },
      ],
    },
    {
      name: "Goftegoo",
      subtitle: "Persian ⇄ English, live",
      status: "In development",
      what: "Live Persian–English transcription and translation, so family conversations across languages are easier to follow.",
      forWho: "Families who move between Persian and English.",
      note: "It records only with everyone's explicit consent.",
      next: "Not public yet. Email me to hear when it's ready.",
      screenshot: "images/goftegoo-translate.jpg",
      screenshotAlt: "Goftegoo's Translate tab on a phone: a Persian message shown in Persian script, Finglish and English, with a note explaining the idiom \"delam barat tang shode\", and a large Tap to talk button.",
      links: [
        { label: "Follow the build", url: "mailto:arouzati@gmail.com?subject=Goftegoo", primary: true },
      ],
    },
  ],

  // ── Selected GitHub projects: smaller cards ───────────────────────
  projects: [
    {
      name: "QuietSync",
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
      image: "images/quietsync-stats.jpg",
      imageAlt: "QuietSync in December 2026: 214 ad breaks muted, 1 hour 47 minutes of quiet. Netflix 142, Hulu 36, YouTube 36.",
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
