// Content for /training_app. Copy is limited to what the Training App README supports.
export const HERO = {
  title: "Training App",
  summary:
    "An offline-first athlete app and an online coach portal I built, for strength sessions, prescribed runs, brick workouts, coach programming, messaging, and descriptive training analytics.",
  status: "Currently in a private pilot.",
};

export const CONNECT = [
  "The coach sends an invitation code.",
  "The athlete enters it once in the app (this step needs a connection).",
  "Programs and check-ins arrive on the athlete's phone.",
  "Logging works offline and syncs when the phone is back online.",
];

export const SECTIONS = [
  {
    id: "athletes",
    heading: "For athletes",
    lede: "A phone app that logs your training without needing a network connection.",
    features: [
      {
        title: "Offline logging",
        body: "A confirmed set or completed session is saved on the phone before sync starts, so logging works without a connection and syncs when you are online.",
      },
      {
        title: "Strength sessions",
        body: "Log weight and reps set by set. A session runs on a frozen snapshot, so later program edits never rewrite a workout already in progress.",
      },
      {
        title: "Runs and brick workouts",
        body: "Prescribed run targets are resolved once at session start and stay on screen as a reference; they are never enforced or scored.",
      },
      {
        title: "Rest timer",
        body: "Count down between sets with -15 / +15 / Skip controls.",
      },
      {
        title: "Exercise catalog",
        body: "Browse a catalog of public-domain exercises and add entries to your own library.",
      },
      {
        title: "Personal playlists",
        body: "Save a date-free collection of your own workouts and start any of them. Each start is a new session, and \"Completed N times\" is counted from your completed sessions.",
      },
      {
        title: "Weekly and monthly recaps",
        body: "Recaps are notifications built on the phone from the same stats as the Me tab. Nothing is sent for an empty period.",
      },
    ],
    shots: [
      {
        src: "/training_app/app-training.webp",
        alt: "Training tab showing a week strip, a playlist card, and today's planned workout beside two completed sessions",
        caption: "Training tab: the week, today's planned workout, and completed sessions",
        kind: "phone",
      },
      {
        src: "/training_app/app-session.webp",
        alt: "Active Back Squat session with three confirmed sets and a running volume total",
        caption: "An active session with confirmed sets",
        kind: "phone",
      },
      {
        src: "/training_app/app-rest-timer.webp",
        alt: "Active session with a rest timer bar counting down and minus 15, plus 15, and Skip controls",
        caption: "Rest timer between sets",
        kind: "phone",
      },
      {
        src: "/training_app/app-library.webp",
        alt: "Library tab with Sessions, Programs, Playlists, and Exercises tabs listing workout templates",
        caption: "Library: session templates and their exercises",
        kind: "phone",
      },
      {
        src: "/training_app/app-playlist.webp",
        alt: "Personal playlist showing one workout completed once and another not yet started",
        caption: "A personal playlist with completion counts",
        kind: "phone",
      },
      {
        src: "/training_app/app-me.webp",
        alt: "Me tab with lifetime stats, recent stats, and a descriptive hybrid training load summary",
        caption: "Me tab: lifetime stats and descriptive training load",
        kind: "phone",
      },
    ],
  },
  {
    id: "coaches",
    heading: "For coaches",
    lede: "An online portal for programming, reviewing, and staying in touch with your athletes.",
    features: [
      {
        title: "Program authoring",
        body: "Build exercises, workouts, programs, and blocks in your own library, or duplicate programs from the shared catalog.",
      },
      {
        title: "Roster",
        body: "See the athletes you actively coach, their recent activity, and how their session-RPE training load changed versus last week. It is descriptive only.",
      },
      {
        title: "Weekly review",
        body: "Each athlete page shows the week beside literature reference ranges, with citations. It describes, never prescribes.",
      },
      {
        title: "Messaging",
        body: "Message your athletes in the portal. Access is limited to your own coaching relationships.",
      },
      {
        title: "Scheduled check-ins",
        body: "A weekly or monthly check-in appears on the athlete's Training tab on its scheduled day. Nothing counts down or is marked missed.",
      },
    ],
    shots: [
      {
        src: "/training_app/portal-roster.webp",
        alt: "Coach portal Athletes page listing the athletes you actively coach with load change per week",
        caption: "Athletes roster (demo account)",
        kind: "desktop",
      },
      {
        src: "/training_app/portal-athlete.webp",
        alt: "Athlete page with session history and a Weekly review card showing reference ranges",
        caption: "Athlete page with the Weekly review card (demo account)",
        kind: "desktop",
      },
      {
        src: "/training_app/portal-library.webp",
        alt: "Coach library with Exercises, Workouts, Programs, and Blocks tabs showing shared programs",
        caption: "Coach library: programs from the shared catalog (demo account)",
        kind: "desktop",
      },
    ],
  },
];
