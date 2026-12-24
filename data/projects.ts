export type Screen = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  device: "desktop" | "phone";
};

export type SystemNode = { name: string; detail: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  /** One sentence, shown beside the preview. */
  summary: string;
  status: string;
  /** What people who saw it told Aaron, in his words. Not a quote. */
  feedback?: string;
  problem: string;
  solution: string;
  /** The hard part, and how it was handled. */
  engineering: { title: string; body: string }[];
  /** Request path, from the person to the data. */
  system: SystemNode[];
  stack: string[];
  links: { label: string; href: string }[];
  screens: Screen[];
  /** Indexes into `screens` for the composed preview. */
  cover: number[];
};

const phone = (src: string, label: string, alt: string, width = 780, height = 1688): Screen => ({
  src: `/projects/${src}.webp`,
  label,
  alt,
  width,
  height,
  device: "phone",
});

const desktop = (src: string, label: string, alt: string, width = 1440, height = 900): Screen => ({
  src: `/projects/${src}.webp`,
  label,
  alt,
  width,
  height,
  device: "desktop",
});

export const projects: Project[] = [
  {
    slug: "suweldopulse",
    name: "SuweldoPulse",
    kind: "Payroll and shift tracker",
    summary: "Log a shift and see your real Philippine take-home pay, after SSS, PhilHealth, Pag-IBIG and tax.",
    status: "Live on web and Android",
    problem:
      "Hourly and part-time workers in the Philippines often find out what they earned on payday, with no easy way to check the night differential, holiday rates or deductions.",
    solution:
      "A phone-first tracker that turns each logged shift into a running payslip. It works offline, needs no account, and also handles budgets, dues and side gigs.",
    engineering: [
      {
        title: "Shifts that cross midnight into a holiday",
        body: "A 10 PM to 4 AM shift can span two pay rates. The engine splits it at midnight and applies each day's multiplier, plus the 10% night differential.",
      },
      {
        title: "Deductions that follow the cutoff",
        body: "Statutory contributions are monthly but pay arrives per cutoff. The engine supports 1–15, 11–25 and weekly schedules, and trues up on the later cutoff.",
      },
      {
        title: "Holidays that update without a release",
        body: "New proclamations ship as a JSON file in the repository. The app falls back to its built-in table when offline.",
      },
    ],
    system: [
      { name: "PWA and Android WebView", detail: "One web codebase, with native home screen widgets" },
      { name: "Pay engine", detail: "Shift splitting, cutoffs, statutory tables, 13th month" },
      { name: "Local storage", detail: "Data stays on the phone" },
      { name: "GitHub Actions", detail: "Builds and publishes the APK release" },
    ],
    stack: ["JavaScript", "PWA", "Java", "Android", "GitHub Actions", "Vercel"],
    links: [
      { label: "Open the app", href: "https://suweldopulse.vercel.app" },
      { label: "Source", href: "https://github.com/Kakashimoto14/SuweldoPulse" },
    ],
    screens: [
      phone("suweldopulse-home", "Home", "SuweldoPulse home screen showing take-home pay so far for the current cutoff", 498, 1078),
      phone("suweldopulse-payslip", "Payslip", "SuweldoPulse payslip listing earnings and statutory deductions line by line", 498, 1078),
      phone("suweldopulse-money", "Money", "SuweldoPulse budget screen splitting pay into needs, wants and savings", 498, 1078),
      phone("suweldopulse-log", "Log shift", "SuweldoPulse form for logging a shift with start, end and day type", 498, 1078),
    ],
    cover: [2, 0, 1],
  },
  {
    slug: "classsync",
    name: "ClassSync",
    kind: "University scheduling system",
    summary: "Generates conflict-free class timetables with a constraint solver, then publishes them to students, teachers and admins.",
    status: "In active development",
    feedback:
      "I showed it to my teachers. They were impressed, and they think it could be used next semester because it deals with schedule conflicts.",
    problem:
      "Building a term timetable by hand means juggling rooms, instructors, sections and availability at the same time, and one late change can break the rest.",
    solution:
      "Administrators set up the term in stages, generate a schedule, review it and publish. Students and teachers each get their own workspace with the next class, room and changes.",
    engineering: [
      {
        title: "Scheduling as a constraint problem",
        body: "OR-Tools CP-SAT models each class as optional intervals with no-overlap constraints, then minimizes an objective over the valid timetables.",
      },
      {
        title: "The solver is not trusted blindly",
        body: "Generated schedules go through a separate validator before anyone can publish them.",
      },
      {
        title: "Identity is not authorization",
        body: "Firebase proves who you are. PostgreSQL decides what you can do, and protected APIs check current membership on the server.",
      },
    ],
    system: [
      { name: "React 19 web app", detail: "Student, teacher and administrator workspaces" },
      { name: "FastAPI gateway", detail: "Verifies Firebase identity and checks membership" },
      { name: "Academic and scheduling services", detail: "CP-SAT generation, independent validation" },
      { name: "PostgreSQL", detail: "Academic records, drafts and published schedules" },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Python", "FastAPI", "OR-Tools", "PostgreSQL", "Firebase", "Docker", "GitHub Actions"],
    links: [
      { label: "Open the site", href: "https://class-sync-bhiv.vercel.app" },
      { label: "Source", href: "https://github.com/Kakashimoto14/ClassSync" },
    ],
    screens: [
      desktop("classsync-landing", "Landing page", "ClassSync landing page with the headline about zero clashes and a sign-in button"),
      desktop("classsync-student", "Student home", "ClassSync student home with the class in progress and today's schedule"),
      desktop("classsync-admin", "Term setup", "ClassSync administrator checklist for setting up an academic term"),
      desktop("classsync-rooms", "Room utilization", "ClassSync report of room utilization by building and room type"),
      desktop("classsync-teacher", "Teacher day", "ClassSync teacher dashboard with the current class and room actions"),
      phone("classsync-mobile", "Mobile", "ClassSync student home on a phone", 360, 800),
      phone("classsync-landing-mobile", "Landing on phone", "ClassSync landing page on a phone"),
    ],
    cover: [0, 6],
  },
  {
    slug: "comport",
    name: "ComPort",
    kind: "Computer lab reservations",
    summary: "Students reserve a whole laboratory or a single PC, and staff approve requests against a published schedule.",
    status: "Live",
    feedback:
      "I showed it to my teachers. They were impressed, and they think it could be used next semester because it deals with schedule conflicts.",
    problem:
      "Lab bookings handled by hand lead to unclear availability, double bookings and records that are hard to trace.",
    solution:
      "A role-based portal where staff publish schedules, students request a slot, and every request is conflict-checked before review. It includes reports, notifications and a booking assistant.",
    engineering: [
      {
        title: "Two kinds of booking, one conflict rule",
        body: "A whole-lab booking blocks every PC, and a PC booking blocks only itself. The server checks both against overlapping times and explains exactly what is in the way.",
      },
      {
        title: "Access by role",
        body: "Admins, laboratory staff and students have separate routes and permissions, enforced by the Express API as well as the interface.",
      },
      {
        title: "An assistant that works without AI",
        body: "When no AI provider is configured, the booking assistant falls back to deterministic answers from the schedule.",
      },
    ],
    system: [
      { name: "React app", detail: "Separate routes for students, staff and admins" },
      { name: "Express API", detail: "Validation, roles, conflict checks, live events" },
      { name: "Prisma", detail: "Typed data access and migrations" },
      { name: "PostgreSQL", detail: "Labs, PCs, schedules and reservations" },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL", "Docker"],
    links: [
      { label: "Open the site", href: "https://www.comlabreservation.app" },
      { label: "Source", href: "https://github.com/Kakashimoto14/comlab-reservation-system" },
    ],
    screens: [
      desktop("comport-dashboard", "Operations", "ComPort operations dashboard with reservation totals and a seven-day trend", 1600, 900),
      desktop("comport-login", "Sign in", "ComPort sign-in page"),
      phone("comport-mobile", "Mobile", "ComPort sign-in page on a phone"),
    ],
    cover: [0, 2],
  },
  {
    slug: "ironpulse",
    name: "IronPulse",
    kind: "Offline workout tutor",
    summary: "An Android strength coach with 3D anatomical guides that runs with no connection at all.",
    status: "Android release",
    problem:
      "Most workout apps need an account and a signal, and few show which muscles a lift should be working.",
    solution:
      "A six-step setup builds a weekly split around your goal, equipment and recovery. Each lift has an animated guide that marks primary, secondary and stabilizer muscles.",
    engineering: [
      {
        title: "Everything ships inside the APK",
        body: "Models, guides and programs are bundled. Training data is saved on the phone and mirrored to IndexedDB as a second copy.",
      },
      {
        title: "An Android build without Gradle",
        body: "GitHub Actions calls aapt, javac, d8, zipalign and apksigner directly to produce a signed APK on every push to main.",
      },
      {
        title: "Checks before each release",
        body: "A QA script runs in CI before the APK is compiled and attached to a GitHub release.",
      },
    ],
    system: [
      { name: "Android shell", detail: "Hosts the bundled web app" },
      { name: "Training engine", detail: "Splits, progression and joint safeguards" },
      { name: "WebGL tutor", detail: "Male and female anatomical models" },
      { name: "Local storage and IndexedDB", detail: "Sessions, records and body logs" },
    ],
    stack: ["JavaScript", "WebGL", "Java", "Android", "IndexedDB", "GitHub Actions"],
    links: [
      { label: "Get the APK", href: "https://github.com/Kakashimoto14/IronPulse/releases" },
      { label: "Source", href: "https://github.com/Kakashimoto14/IronPulse" },
    ],
    screens: [
      phone("ironpulse-today", "Today", "IronPulse today screen with the planned upper body session"),
      phone("ironpulse-tutor", "Tutor", "IronPulse anatomical explorer with front and back figures"),
      phone("ironpulse-athlete", "Athlete", "IronPulse athlete profile with goal, split and equipment"),
    ],
    cover: [0, 1, 2],
  },
  {
    slug: "laine",
    name: "Laine",
    kind: "Private health tracker",
    summary: "A cycle tracker that keeps health data encrypted on the phone and shows how close its past predictions were.",
    status: "Android pre-release, v0.14",
    problem:
      "Reproductive health data is among the most sensitive a phone can hold, yet many trackers send it to a server.",
    solution:
      "An offline app with no account, ads or tracking. It shows the whole cycle on one dial, answers questions in English, Filipino and Taglish from a library on the phone, and makes a one-page report for a doctor. You can look around with sample data before entering anything.",
    engineering: [
      {
        title: "Predictions that admit doubt",
        body: "The engine always gives an 80% range with a confidence label. Every build checks it against simulated cycles, to confirm that the ranges hold the real date about 80% of the time.",
      },
      {
        title: "Encrypted, with a real decoy",
        body: "A random 256-bit key is wrapped with a key made from the PIN and kept in the Android Keystore. The decoy PIN opens a separate encrypted database, so the real one is never touched.",
      },
      {
        title: "Privacy enforced by the build",
        body: "Network code may exist in two files only, one for updates and one for the encrypted partner relay. The build fails if it appears anywhere else.",
      },
    ],
    system: [
      { name: "Flutter interface", detail: "Today, calendar, insights, Ask Laine and partner view" },
      { name: "Dart engine", detail: "Predictions and ranges, no network and no Flutter code" },
      { name: "Encrypted SQLite", detail: "Separate real and decoy databases" },
      { name: "Partner relay on Supabase", detail: "Optional, receives only end-to-end encrypted data" },
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Drift", "SQLite", "Kotlin", "Supabase", "Android", "GitHub Actions"],
    links: [
      { label: "Get the APK", href: "https://github.com/Kakashimoto14/Laine/releases" },
      { label: "Source", href: "https://github.com/Kakashimoto14/Laine" },
    ],
    screens: [
      phone("laine-today", "Today", "Laine today screen with the whole cycle on one dial and a ball of yarn on the current day"),
      phone("laine-calendar", "Calendar", "Laine calendar in the dark theme with logged, fertile and predicted days"),
      phone("laine-insights", "Insights", "Laine insights comparing each past prediction with the day the period came"),
      phone("laine-ask", "Ask Laine", "Ask Laine answering a question about cramps in Filipino, with sources"),
      phone("laine-partner", "Partner view", "Laine partner view with what was shared and ways to help"),
      phone("laine-welcome", "First run", "Laine welcome screen with an example dial and a sample data option"),
    ],
    cover: [1, 0, 2],
  },
  {
    slug: "klipzu",
    name: "Klipzu",
    kind: "Video, music and photo saver",
    summary: "An Android app that saves your own videos, music and photos from a link, with a player and editor built in.",
    status: "Android release, v1.5",
    problem:
      "Saving a clip you made or have permission to use often means ad-heavy sites, extra watermarks and lower quality.",
    solution:
      "Paste or share a link and Klipzu downloads it on the phone in the best quality available, with no ads or account. The queue can pause, resume and survive closing the app. A library, a player, an audio mixer and a trimmer work on the files afterwards.",
    engineering: [
      {
        title: "Downloads run on the phone",
        body: "yt-dlp, ffmpeg and aria2c are bundled in the app. Some sites block cloud servers, which the web version depends on, so the app uses the phone's own connection.",
      },
      {
        title: "Updates it can trust",
        body: "Before installing an update, Klipzu checks the APK against the release checksum and confirms that it is newer and signed with the same key.",
      },
      {
        title: "Links are untrusted input",
        body: "The web service resolves each link first and refuses private or local addresses, so it can't be used to reach the server's own network.",
      },
    ],
    system: [
      { name: "Kotlin and Jetpack Compose app", detail: "Home, downloads, library and settings" },
      { name: "Download queue", detail: "Saved in a Room database, with pause, resume and retry" },
      { name: "Media engine", detail: "yt-dlp, ffmpeg and aria2c on the device" },
      { name: "Web version", detail: "FastAPI service with rate limits and a 15-minute file lifetime" },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Room", "Android", "Python", "FastAPI", "PWA", "Docker", "GitHub Actions"],
    links: [
      { label: "Get the APK", href: "https://github.com/Kakashimoto14/Klipzu/releases/latest" },
      { label: "Source", href: "https://github.com/Kakashimoto14/Klipzu" },
    ],
    screens: [
      phone("klipzu-android", "Home", "Klipzu home screen with a paste link button and shortcuts to browse sites"),
      phone("klipzu-downloads", "Downloads", "Klipzu downloads list with two videos and one audio file"),
      phone("klipzu-formats", "Formats", "Klipzu format picker with audio and video qualities and their sizes"),
      phone("klipzu-settings", "Settings", "Klipzu sharing and clipboard settings"),
    ],
    cover: [1, 0, 2],
  },
  {
    slug: "attendo",
    name: "Attendo",
    kind: "QR attendance",
    summary: "Instructors open a session, students scan a code that expires in 30 seconds, and the record is ready to export.",
    status: "Live, capstone project",
    problem:
      "Paper attendance takes class time, and a static QR code can be photographed and shared with someone who is not in the room.",
    solution:
      "Instructors see today's classes, open a session and watch names appear as students scan. The QR code changes every 30 seconds, and saved records can be corrected and exported to Excel. The demo runs the real instructor app on sample data, with no account.",
    engineering: [
      {
        title: "Codes that go stale",
        body: "Each attendance token lasts 30 seconds and is checked on the server, which limits how useful a forwarded photo can be.",
      },
      {
        title: "The browser never writes records",
        body: "Class and attendance data goes through FastAPI with a verified Firebase token. Firestore rules block direct client changes.",
      },
      {
        title: "Two ways to check in",
        body: "Students can use the installable web portal or the Flutter Android app against the same API.",
      },
    ],
    system: [
      { name: "React PWA and Flutter app", detail: "Instructor portal, student portal, Android" },
      { name: "Firebase Authentication", detail: "Email and Google sign-in" },
      { name: "FastAPI on Vercel", detail: "Sessions, rotating tokens, exports" },
      { name: "Cloud Firestore", detail: "Classes, enrollments and attendance" },
    ],
    stack: ["React", "JavaScript", "Vite", "PWA", "Python", "FastAPI", "Firebase", "Flutter", "Dart", "Android", "Vercel"],
    links: [
      { label: "Try the demo", href: "https://attendo-jade.vercel.app/demo/dashboard.html" },
      { label: "Open the site", href: "https://attendo-jade.vercel.app" },
      { label: "Source", href: "https://github.com/Kakashimoto14/attendo" },
    ],
    screens: [
      desktop("attendo-front", "Front page", "Attendo front page styled as a yellow paper attendance sheet with handwritten names"),
      desktop("attendo-checkin", "Live check-in", "Attendo class page with an active QR code and 13 of 24 sample students checked in"),
      desktop("attendo-today", "Classes", "Attendo instructor view with today's classes and three class sections"),
      desktop("attendo-records", "Attendance log", "Attendo log of saved attendance sessions with present and absent counts"),
      phone("attendo-phone", "Mobile", "Attendo front page on a phone"),
    ],
    cover: [0, 4],
  },
  {
    slug: "cafe-pos",
    name: "Cozy Cafe POS",
    kind: "Point of sale",
    summary: "Order entry, receipts, recipes linked to stock and sales reports for a small cafe.",
    status: "Live, still adding features",
    problem:
      "Handwritten orders and separate calculators slow down the counter and make daily sales and stock hard to reconcile.",
    solution:
      "A cashier terminal with catalog, discounts, add-ons and receipts, plus manager screens for inventory, team accounts and reporting.",
    engineering: [
      {
        title: "Recipes tied to ingredients",
        body: "Menu items link to ingredient recipes, so stock is tracked at the ingredient level and not only per product.",
      },
      {
        title: "Logic close to the data",
        body: "Business operations run as Supabase SQL functions and Edge Functions, and the React client calls those.",
      },
    ],
    system: [
      { name: "React terminal", detail: "Admin, manager and cashier access" },
      { name: "Supabase Auth", detail: "Staff sign-in and roles" },
      { name: "RPC and Edge Functions", detail: "Checkout, receipts and team accounts" },
      { name: "PostgreSQL", detail: "Catalog, orders, recipes and stock" },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL"],
    links: [
      { label: "Open the site", href: "https://cozy-cafe-pos.vercel.app" },
      { label: "Source", href: "https://github.com/Kakashimoto14/cafe-pos" },
    ],
    screens: [desktop("cafepos-terminal", "Cashier terminal", "Cozy Cafe POS cashier terminal with a product grid and cart", 1600, 899)],
    cover: [0],
  },
  {
    slug: "dcart",
    name: "D'Cart",
    kind: "Grocery ordering",
    summary: "Online ordering and store operations for a grocery that delivers only within Rodriguez, Rizal.",
    status: "Live",
    problem:
      "A local grocery needed to take orders online without accepting deliveries it could not fulfill.",
    solution:
      "A storefront with cart, checkout and order tracking, and an operations dashboard for products, inventory, orders and customers.",
    engineering: [
      {
        title: "The delivery zone is a server rule",
        body: "Addresses outside Rodriguez, Rizal are rejected by the backend at checkout, not only hidden in the interface.",
      },
      {
        title: "Operations in one view",
        body: "Low stock, pending orders, refunds and notification health sit on a single dashboard for store staff.",
      },
    ],
    system: [
      { name: "React storefront and admin", detail: "Customer ordering and store operations" },
      { name: "Express API", detail: "JWT sessions, orders, address rules" },
      { name: "Redis", detail: "Background notification jobs" },
      { name: "PostgreSQL with Prisma", detail: "Products, stock and orders" },
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL", "Redis", "Docker"],
    links: [
      { label: "Open the site", href: "https://d-cartt.vercel.app" },
      { label: "Source", href: "https://github.com/Kakashimoto14/D-CART" },
    ],
    screens: [desktop("dcart-dashboard", "Store operations", "D'Cart operations dashboard with orders, stock alerts and performance", 1600, 900)],
    cover: [0],
  },
];

export const alsoBuilt = [
  { name: "Auto-tidy", note: "Downloads sorter for Windows", href: "https://github.com/Kakashimoto14/Auto-Tidy" },
  { name: "Rogelio Catering", note: "Business website", href: "https://rogelio-catering-website.vercel.app" },
] as const;

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNeighbors(slug: string): { previous: Project; next: Project } {
  const index = projects.findIndex((project) => project.slug === slug);
  const at = (i: number) => projects[(i + projects.length) % projects.length] as Project;
  return { previous: at(index - 1), next: at(index + 1) };
}

/** Link preview image, one per project. */
export function getShareImage(project: Project) {
  return { url: `/og/${project.slug}.jpg`, width: 1200, height: 630, alt: `${project.name}, ${project.kind.toLowerCase()}` };
}
