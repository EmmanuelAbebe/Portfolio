import type { Project } from "./types";

/** Returns the value only in `next dev`, so placeholders never reach production. */
const devOnly = <T,>(value: T): T | undefined =>
  process.env.NODE_ENV === "development" ? value : undefined;

// Order: most complete first, then the live, most polished UI; recruiters often only read the first cards.

export const projects: Project[] = [
  {
    slug: "coachmechess",
    title: "CoachMeChess — AI Chess Coach",
    status: "in-progress",
    period: { start: "2025-11" },
    role: "Solo developer",
    aiAssisted: true,
    featured: true,
    focus: ["frontend", "backend", "data", "ml"],
    oneLiner:
      "Stockfish finds the mistake; an LLM explains why, using the player's own game history.",
    note: "In active development; the most complete of my projects. Co-developed with Claude (Anthropic) using Claude Code.",
    stack: [
      "Next.js (App Router)",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Auth.js",
      "Stockfish (WASM, Web Worker)",
      "chess.js",
      "Vercel AI SDK",
      "Python (polars, LightGBM, FAISS)",
      "FastAPI",
      "Claude (Claude Code)",
    ],
    highlights: [
      "Runs Stockfish in a Web Worker; move quality (best → blunder) is computed deterministically from eval swings, never by the LLM.",
      "Streaming coach endpoint with tool calls that annotate squares and arrows on the board; users bring their own OpenAI / Anthropic / Gemini / Groq key.",
      "Offline Python pipeline over the Lichess open database builds style + skill profiles; a FastAPI service matches a user to similar, stronger players.",
      "Imports games from Lichess and Chess.com; Auth.js + Prisma accounts, profiles, and game history.",
    ],
    resumeBullets: [
      "Ran Stockfish (WASM) in a Web Worker and classified move quality deterministically from win-probability swings; the LLM only explains, so it can't invent evaluations.",
      "Built a streaming coach API with tool calls that draw arrows and highlights on the board; supports user-supplied OpenAI, Anthropic, Gemini, and Groq keys.",
      "Wrote an offline Python pipeline (polars, LightGBM, FAISS) over the Lichess database that builds player style profiles, served by FastAPI.",
      "Game import from Lichess and Chess.com with Auth.js + Prisma accounts and PostgreSQL game history.",
    ],
    media: {
      thumbnail: {
        src: "/projects/coachmechess/landing.webp",
        alt: "CoachMeChess landing page: an AI coach comment explaining a castling mistake next to the board.",
        caption: "Landing page, with an example coach comment.",
      },
      gallery: [
        {
          src: "/projects/coachmechess/board.webp",
          alt: "The board workspace: the AI coach panel above the board, with the evaluation shown at the top right.",
          caption: "The board workspace. Coaching comments stream into the panel above the board.",
        },
      ],
    },
    links: {
      demo: "https://chessapp-five.vercel.app/",
      repo: "https://github.com/EmmanuelAbebe/chessapp",
    },
    details: {
      problem:
        "Engines say a move was bad but not why, and they know nothing about the player's habits. General-purpose chatbots explain fluently but get chess facts wrong.",
      architecture:
        "The browser runs Stockfish and chess.js to produce evaluations and move classifications. /api/coach sends those facts, plus a summary of the player's stored profile, to the selected LLM and streams the explanation back. /api/player-profile fetches the user's games and calls a separate Python FastAPI service, backed by an offline pipeline (ingest → features → engine labels → models → player vectors), to build the profile stored in PostgreSQL.",
      decisions: [
        "The engine decides, the LLM only phrases: classification happens before the model is called, so it can't invent a wrong evaluation.",
        "Engine analysis runs client-side, so it costs no server compute and needs no network round trip per move.",
        "All user-supplied API keys pass through one server function and are never logged.",
        "Pipeline ingest streams compressed monthly dumps without storing them and checkpoints so it can resume; the expensive Stockfish labelling stage runs on a cloud spot VM.",
      ],
    },
  },

  {
    slug: "gridline-gp",
    title: "Gridline GP — F1-Style Racing Game",
    status: "in-progress",
    period: { start: "2026-10" },
    role: "Solo developer",
    aiAssisted: true,
    featured: true,
    focus: ["systems", "frontend", "backend"],
    oneLiner:
      "A desktop racing game with a real tyre-and-downforce physics model, AI rivals, and your phone as a tilt steering wheel.",
    note: "Alpha (v0.1.0-alpha.1): installers for Windows, macOS, and Linux are on the GitHub Releases page. Co-developed with Claude (Anthropic) using Claude Code.",
    stack: [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Electron",
      "Vite",
      "WebSockets",
      "Python",
      "Blender (bpy scripts)",
      "Vercel Functions",
      "Claude (Claude Code)",
    ],
    highlights: [
      "Physics with an engine and gearbox, tyre temperature and wear, downforce, slipstream, fuel, pit stops, and damage. It runs headless in Node, so laps can be tested and benchmarked without rendering.",
      "AI drivers use the same chassis model as the player, with racing lines, racecraft, mistakes, and difficulty from ROOKIE to ALIEN.",
      "Phone tilt wheel: pair by QR code over a local WebSocket server inside the app. The phone vibrates as force feedback on kerbs.",
      "Nine invented circuits, three with real elevation. The garage covers setup (wings, differential, suspension, tyre pressures) and livery. Time trials against ghost laps feed an online leaderboard.",
    ],
    resumeBullets: [
      "Wrote a rendering-free physics sim (engine, gearbox, tyre wear and temperature, downforce, fuel, damage) that runs headless in Node for tests and benchmarks.",
      "AI drivers share the player's chassis model, with racing lines, racecraft, mistakes, and difficulty from ROOKIE to ALIEN.",
      "Phone-as-steering-wheel: QR pairing over a local WebSocket server inside Electron, with vibration as force feedback.",
      "Ships Windows, macOS, and Linux installers via Vite + Electron; a Vercel Functions API stores leaderboard times and ghost laps.",
    ],
    media: {
      thumbnail: {
        src: "/projects/gridline-gp/race-start.webp",
        alt: "In-race view from behind a yellow single-seater on the grid, start lights coming on, with the HUD showing running order, tyres, fuel, revs, and gear.",
        caption: "The start of a race: ten cars on the grid, lights coming on.",
      },
      gallery: [
        {
          src: "/projects/gridline-gp/start-menu.webp",
          alt: "Start menu with tiles for continuing a race, race weekend, quick race, time trial, leaderboard, garage, controller, and settings.",
          caption: "Start menu.",
        },
        {
          src: "/projects/gridline-gp/garage.webp",
          alt: "Garage with a 3D model of the yellow car and stats for the GP Hybrid and GP Electric car classes.",
          caption: "Garage: two car classes, each with its own setup, tyres and mods.",
        },
      ],
    },
    links: {
      repo: "https://github.com/EmmanuelAbebe/gridline-gp",
      download: "https://github.com/EmmanuelAbebe/gridline-gp/releases/latest",
    },
    details: {
      problem:
        "I wanted a racing game that feels close to a sim but plays with whatever you have: a keyboard, a controller, or the phone in your pocket as a steering wheel.",
      architecture:
        "src/sim is a pure simulation with no DOM or Three.js, covering car, tyres, chassis, race rules, pit lane, and replays. src/game handles rendering, input, HUD, and menus on top of it. Vite bundles everything into one self-contained index.html, which Electron packages for each OS. Electron also runs the phone wheel's HTTPS/WebSocket server. Trees, pits, and stands are generated by headless Blender scripts and committed as .glb files. A small Vercel Functions API stores leaderboard times and ghost laps.",
      decisions: [
        "Kept the sim free of rendering code, so physics changes are covered by Node tests and bench scripts instead of manual test drives.",
        "AI runs on the player's car model rather than a scripted path, so it brakes, slides, and makes mistakes under the same physics.",
        "Generated the 3D models with scripted Blender so they're reproducible and tweakable in code, while players and CI never need Blender installed.",
        "Every garage setting defaults to a stock value that changes nothing, so new setup options never alter existing lap times or ghosts.",
      ],
    },
  },

  {
    slug: "asl-translator",
    title: "ASL Translator — Capstone Project",
    status: "complete",
    period: { start: "2025-05", end: "2025-07" },
    role: "Front-end developer",
    team: {
      size: 6,
      contributions: [
        "Most of the React front end",
        "Webcam view and in-browser MediaPipe hand tracking",
        "API connection to the model",
        "Sign-in, sign-up and password-reset flows, plus the front end of Google sign-in (never finished)",
      ],
    },
    focus: ["frontend", "ml"],
    oneLiner:
      "Translates American Sign Language fingerspelling to text in real time from a webcam.",
    note: "Bachelor's capstone project, built with a team of five other students. I built most of the React front end: the webcam view and MediaPipe hand tracking, the API connection to the model, and the sign-in flows. Google sign-in was started but never finished: it currently throws an error.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Bootstrap",
      "MediaPipe Hands",
      "FastAPI",
      "PyTorch",
      "SQLite + SQLModel",
      "JWT",
      "Docker",
      "GitHub Actions",
    ],
    highlights: [
      "MediaPipe tracks the hand in the browser and sends only its 21 landmarks to the server, never the video itself.",
      "A FastAPI endpoint normalizes the landmarks and runs a PyTorch classifier for the 26 letters, returning the letter, its confidence, and the inference time.",
      "Accounts with JWT auth; signed-in users get a prediction history and their stats.",
      "Shipped as one Docker image. GitHub Actions runs the frontend and Python tests and deploys main to a VPS.",
    ],
    resumeBullets: [
      "Built most of the React + TypeScript front end for a six-person capstone: webcam view, in-browser MediaPipe hand tracking, and the API connection to the model.",
      "The client sends only 21 hand landmarks per frame, never video, to a FastAPI + PyTorch classifier for the 26 letters.",
      "Built the sign-in, sign-up and password-reset flows against the JWT auth API.",
    ],
    media: {
      thumbnail: {
        src: "/projects/asl-translator/home.webp",
        alt: "ASL Translator main screen: webcam view with camera controls, prediction history, translated output, and model statistics panels.",
        caption: "Main screen, running locally (the webcam feed is a browser test pattern in this capture).",
      },
      gallery: [
        {
          src: "/projects/asl-translator/landmarks.webp",
          alt: "Diagram of the 21 hand landmarks MediaPipe tracks, beside the words 'Fingerspelling to text'.",
          caption: "The 21 hand landmarks MediaPipe tracks per frame; only these, never video, are sent to the model.",
        },
      ],
      // TODO: replace with the real YouTube demo link and drop devOnly/placeholder.
      video: devOnly({
        url: "https://www.youtube.com/watch?v=VIDEO_ID_HERE",
        title: "ASL Translator demo: fingerspelling to text from a webcam",
        placeholder: true,
      }),
    },
    links: {
      repo: "https://github.com/KareemSalem736/ASL-translator",
    },
    details: {
      problem:
        "People who don't know ASL can't follow fingerspelling, and existing tools often need special hardware or upload raw video.",
      architecture:
        "The React app (Vite) shows the webcam feed and runs MediaPipe Hands to extract 21 3D hand landmarks per frame. It posts them with axios to a FastAPI /predict route. The route centres the landmarks on the wrist and scales them, then runs a TorchScript MLP (63 inputs → 256 → 128 → 26 letters). Users, auth, and prediction history are stored in SQLite through SQLModel. Supervisord runs the frontend and backend in one Docker container.",
      decisions: [
        "Extracting landmarks on the client keeps video off the server, cuts each request to 63 numbers, and makes inference cheap enough for CPU.",
        "Normalizing landmarks relative to the wrist makes the model independent of where the hand is in the frame and how close it is to the camera.",
        "A small MLP over landmarks instead of a CNN over images: faster to train and run, at the cost of only covering static letters.",
        "Predictions under 80% confidence aren't counted toward a user's stats, so noisy frames don't inflate the history.",
      ],
    },
  },

  {
    slug: "studio-reservation",
    title: "Studio Reservation App",
    status: "in-progress",
    period: { start: "2026-01" },
    role: "Solo developer",
    featured: true,
    focus: ["frontend", "backend"],
    oneLiner:
      "Hourly booking for a recording studio: pick a package and time slot, then pay.",
    note: "In progress: the front end is finished and live; payments and persistence are on a feature branch.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Stripe (Payment Intents + webhooks)",
      "Zod",
    ],
    highlights: [
      "My most polished UI: responsive, mobile-first booking flow with pricing packages, month calendar, time-slot grid, and live booking summary.",
      "Reservation schema tracks a full payment lifecycle (REQUIRES_PAYMENT → PAID → CONFIRMED / REFUNDED / DISPUTED).",
      "Stripe webhook verifies signatures and updates reservation status from payment events.",
    ],
    resumeBullets: [
      "Built a responsive, mobile-first booking flow: packages, month calendar, time-slot grid, and live summary.",
      "Designed a reservation schema with a full payment lifecycle; a unique slot key rejects a duplicate booking with a 409 before any card is charged.",
      "Building Stripe Payment Intents checkout (in progress) with signature-verified webhooks as the source of truth for payment status.",
    ],
    media: {
      thumbnail: {
        src: "/projects/studio-reservation/home.webp",
        alt: "Studio Reservation home page: a dark hero image of a microphone with 'Record like a pro, Zero Friction'.",
        caption: "Home page (live).",
      },
      gallery: [
        {
          src: "/projects/studio-reservation/package-step.webp",
          alt: "Booking step one: Hourly, Half Day and Full Day packages, with an empty booking summary.",
          caption: "Step 1: choose a package.",
        },
        {
          src: "/projects/studio-reservation/date-time-step.webp",
          alt: "Booking step two: a month calendar and a time-slot grid, with the summary filled in for a $50 hourly session.",
          caption: "Step 2: date and time. The summary updates as you choose.",
        },
      ],
    },
    links: {
      demo: "https://studio-reservation-seven.vercel.app/",
      repo: "https://github.com/EmmanuelAbebe/StudioReservation",
    },
    details: {
      problem:
        "A small studio took bookings by phone and text, which caused double-bookings and unpaid no-shows.",
      architecture:
        "The client builds a reservation draft (package, studio, slot). The server validates it with Zod, inserts a REQUIRES_PAYMENT reservation, and creates a Stripe PaymentIntent. The Stripe webhook then marks the reservation PAID or FAILED.",
      decisions: [
        "Reserve the slot before charging: a unique slotKey makes the second request for the same slot fail with 409 instead of double-charging.",
        "Snapshot customer contact info and package on the reservation instead of relying on the User row.",
        "Webhook, not client redirect, is the source of truth for payment status.",
      ],
    },
  },

  {
    slug: "salon-booking",
    title: "Salon Booking & Management System",
    status: "in-progress",
    period: { start: "2025-12" },
    role: "Solo developer",
    focus: ["backend", "frontend", "data"],
    oneLiner:
      "Customer booking plus a role-protected staff/admin dashboard for a hair salon.",
    note: "In progress: the backend APIs and the dashboard UI are built but not yet connected (the dashboard shows sample data); not deployed.",
    stack: [
      "Next.js (App Router)",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Session auth + RBAC",
      "Tailwind CSS",
    ],
    highlights: [
      "Availability API computes each stylist's open slots from weekly hours, breaks, and existing appointments (the three-step booking UI isn't wired to it yet).",
      "Availability computed from each stylist's weekly hours, breaks, and existing appointments.",
      "Server-side overlap check rejects double-bookings; customer + appointment are created in one transaction.",
      "Role-gated admin API for appointments, clients, services, and staff; the dashboard UI for it is built on sample data and not yet wired up.",
    ],
    resumeBullets: [
      "Built an availability API that computes each stylist's open slots from weekly hours, breaks, and existing appointments.",
      "Rejected double-bookings server-side and created customer + appointment in one Prisma transaction.",
      "Built a role-gated admin API with DB-backed sessions (bcrypt, 14-day tokens), re-checking the ADMIN role in every handler.",
    ],
    media: {
      thumbnail: {
        src: "/projects/salon-booking/dashboard.webp",
        alt: "Salon admin dashboard: today's appointments with status, and revenue tiles for net sales, tips, average ticket, and utilization.",
        caption: "Admin dashboard UI, showing sample data (not yet connected to the admin API).",
      },
      gallery: [
        {
          src: "/projects/salon-booking/calendar.webp",
          alt: "Dashboard calendar listing appointments by day with service, time, duration, and status, plus booked minutes and utilization per day.",
          caption: "Calendar view with per-day utilization.",
        },
        {
          src: "/projects/salon-booking/services-admin.webp",
          alt: "Services admin: services grouped by category with duration and price range, and buttons to add services and categories.",
          caption: "Services admin, grouped by category.",
        },
        {
          src: "/projects/salon-booking/booking-step-1.webp",
          alt: "Customer booking step one: a checklist of salon services under a three-step progress bar.",
          caption: "Customer booking, step 1: choose services.",
        },
      ],
    },
    links: {
      repo: "https://github.com/EmmanuelAbebe/Hiarsalon",
    },
    details: {
      problem:
        "A salon was managing bookings, stylist schedules, and client records across separate manual tools, with no separation between staff and admin access.",
      architecture:
        "Next.js route handlers under /api/booking and /api/admin sit on a Prisma data layer over PostgreSQL. The schema models services, staff, weekly hours and breaks, customers, and appointments. Appointment line items snapshot service name, duration, and price so later price changes don't rewrite history. Middleware redirects unauthenticated dashboard requests; each admin handler re-checks the DB-backed session and role.",
      decisions: [
        "Chose DB-backed session tokens over JWTs so deactivating a user takes effect immediately.",
        "Checked roles in every handler, not just middleware, so a missed route can't leak admin data.",
        "Stored times as minutes-from-midnight per weekday for staff hours, which keeps availability math simple.",
        "Known limitation: the overlap check runs just before the insert transaction, not inside it; an exclusion constraint would close the remaining race.",
      ],
    },
  },
];
