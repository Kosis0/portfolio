export type ProjectCategory =
  | "Systems & AI"
  | "Full-Stack & Cloud"
  | "Frontend & Product"
  | "Leadership & Embedded"

export type ProjectVisibility =
  | "open-source"
  | "private-org"
  | "production-client"
  | "hardware-lab"

export interface ContactInfo {
  whatsapp: string
  whatsappUrl: string
  phone: string
  telHref: string
  email: string
  mailto: string
  githubUser: string
  githubUrl: string
  portfolioUrl: string
}

export interface ProjectItem {
  id: string
  title: string
  shortTitle: string
  tagline: string
  category: ProjectCategory
  featured: boolean
  showOnResume: boolean
  year: string
  role: string
  visibility: ProjectVisibility
  visibilityLabel: string
  summary: string
  resumeBullet: string
  problem: string
  architecture: string[]
  decisions: string[]
  metrics: { label: string; value: string }[]
  stack: string[]
  repoUrl?: string
  repoLabel?: string
  liveUrl?: string
  liveLabel?: string
  image?: string
  secondaryImage?: string
}

export interface CapabilityGroup {
  id: string
  title: string
  items: string[]
}

export interface ExperienceItem {
  id: string
  period: string
  title: string
  organization: string
  location: string
  type: "Leadership" | "Internship" | "Independent" | "Education"
  summary: string
  highlights: string[]
}

export interface EngineeringNoteSection {
  heading: string
  paragraphs: string[]
  diagram?: string
  bullets?: string[]
}

export interface EngineeringNote {
  slug: string
  title: string
  category: string
  date: string
  readTime: string
  summary: string
  repoUrl: string
  repoLabel: string
  stack: string[]
  sections: EngineeringNoteSection[]
  takeaways: string[]
}

export interface GithubSnapshot {
  username: string
  profileUrl: string
  publicRepos: number
  topLanguages: string[]
  latestPushIso: string
  latestPushLabel: string
  liveDeploymentsCount: number
  isLive: boolean
}

export const portfolioData = {
  personalInfo: {
    name: "Kosi Udeh",
    legalName: "Udeh Kosisochukwu Emmanuel",
    role: "Software Engineer",
    location: "Nigeria (WAT · UTC+1)",
    academic: "B.Sc. Computer Science, Afe Babalola University (ABUAD)",
    graduation: "Expected October 2027",
  },
  contactInfo: {
    whatsapp: "+234 911 795 0895",
    whatsappUrl: "https://wa.me/2349117950895",
    phone: "+234 707 107 0282",
    telHref: "tel:+2347071070282",
    email: "kosiudeh627@gmail.com",
    mailto: "mailto:kosiudeh627@gmail.com",
    githubUser: "Kosis0",
    githubUrl: "https://github.com/Kosis0",
    portfolioUrl: "https://portfolio-lac-seven-pykd0ipign.vercel.app",
  } as ContactInfo,
  githubFallback: {
    username: "Kosis0",
    profileUrl: "https://github.com/Kosis0",
    publicRepos: 15,
    topLanguages: ["TypeScript", "Rust", "Python", "PostgreSQL", "C++"],
    latestPushIso: "2026-12-26T02:55:51Z",
    latestPushLabel: "Dec 2026",
    liveDeploymentsCount: 3,
    isLive: false,
  } as GithubSnapshot,
  projects: [
    {
      id: "kinesis-v3",
      title: "KINESIS v3",
      shortTitle: "KINESIS v3",
      tagline: "Privacy-first movement & physical therapy engine in Rust, WASM, and Tauri v2",
      category: "Systems & AI",
      featured: true,
      showOnResume: true,
      year: "2026",
      role: "Sole Architect",
      visibility: "open-source",
      visibilityLabel: "Open Source",
      summary:
        "A cross-platform home exercise and fine-motor tracking companion built around a single 7-crate Rust biomechanics core compiled to both native Tauri v2 and browser WebAssembly. Raw camera frames, MediaPipe pose/hand inference, and rigid-bone IK never leave the device; structured sessions sync to Supabase Postgres under Row-Level Security.",
      resumeBullet:
        "Architected pure-Rust/WASM clinical biomechanics engine (rigid-bone IK, Silbernagel adaptive dosing, XChaCha20-Poly1305 encrypted vault, HL7 FHIR R4 export) with Tauri v2, React 19, on-device MediaPipe Web Worker vision, Supabase RLS sync, WCAG 2.2 AAA UI, and 54,000-frame soak testing.",
      problem:
        "Movement-tracking software usually splits math between browser JavaScript and native codebases, letting joint angles drift across platforms while uploading sensitive webcam video to remote servers.",
      architecture: [
        "7-crate Cargo workspace (kinesis-ik, kinesis-core, kinesis-rx, kinesis-sim, kinesis-vault, kinesis-fhir, kinesis-speech) compiled to both native Rust (Tauri v2) and browser WASM inside a dedicated Vision Web Worker.",
        "Anatomically constrained rigid-bone Inverse Kinematics solver locking subject-specific bone lengths and clamping physiological joint limits to prevent hyperextension and occlusion teleportation.",
        "Dedicated Vision Web Worker with 1-slot drop-oldest backpressure, thermal watchdog, GPU-to-CPU fallback, and fail-closed SHA-256 verification of pinned local MediaPipe models.",
        "Native KVLT v2 encrypted vault (64 KiB padded XChaCha20-Poly1305 in-memory SQLite, OS Keyring DEK, HMAC-SHA256 audit chain) paired with Supabase PKCE Auth, RLS Postgres tables, and a GDPR Art. 17 account-erasure Edge Function.",
      ],
      decisions: [
        "Compiled one Rust core to native and WASM instead of maintaining twin TypeScript math—verified with 5 deterministic synthetic personas (kinesis-sim) and WASM parity tests.",
        "Kept all raw video and landmark computation strictly on-device, locking CSP connect-src to local IPC and the Supabase origin.",
        "Verified WCAG 2.2 AAA clinical contrast themes with Playwright E2E, axe-core, and a 54,000-frame Vision/WASM soak run.",
      ],
      metrics: [
        { label: "Workspace", value: "7 Rust Crates" },
        { label: "Protocols", value: "5 Packs · 10 JSON DSL" },
        { label: "Soak Test", value: "54,000 Frames" },
        { label: "Accessibility", value: "WCAG 2.2 AAA" },
      ],
      stack: ["Rust", "WASM", "Tauri v2", "React 19", "MediaPipe", "Supabase RLS"],
      repoUrl: "https://github.com/Kosis0/kinesis-rehab",
      repoLabel: "Kosis0/kinesis-rehab",
    },
    {
      id: "monolith-erp",
      title: "MONOLITH ERP",
      shortTitle: "MONOLITH ERP",
      tagline: "Enterprise workforce & financial ledger with Supabase Realtime and 5-tier RBAC",
      category: "Full-Stack & Cloud",
      featured: true,
      showOnResume: true,
      year: "2026",
      role: "Full-Stack Engineer",
      visibility: "open-source",
      visibilityLabel: "Open Source · Live",
      summary:
        "Full-stack Enterprise Resource Planning and Human Capital operating system built with React 19, Vite, and Supabase PostgreSQL. Backed by 13 relational tables with Row-Level Security, multi-device WebSocket sync, 5-tier hierarchical RBAC, live supply-chain reorder tracking, and handcrafted pure-SVG charts.",
      resumeBullet:
        "Engineered full-stack ERP & HR platform on React 19, Vite, and Supabase PostgreSQL (13 relational tables, RLS, WebSocket realtime sync, 5-tier RBAC, supply chain & org chart, pure-SVG analytics) deployed live on Vercel with CI quality gates.",
      problem:
        "Internal ERP tools often ship megabytes of charting and component library bloat while enforcing permissions only in frontend conditionals rather than at the database boundary.",
      architecture: [
        "13 normalized PostgreSQL tables with foreign-key constraints, Supabase Row-Level Security policies, and WebSocket realtime subscriptions across devices.",
        "5-tier hierarchical RBAC model spanning Staff (Tier 1), Senior Contributor (Tier 2), Manager (Tier 3), Director (Tier 4), and Executive C-Suite (Tier 5).",
        "Handcrafted pure-SVG visualization engine (Bezier revenue/expense trends, interactive donuts, cash-flow grouped bars, horizontal OpEx charts) with zero third-party chart dependencies.",
        "Supply-chain reorder alerts, 1-click Purchase Order generation, interactive SVG org chart, offline dual-write persistence, and GitHub Actions CI.",
      ],
      decisions: [
        "Replaced third-party chart libraries with custom pure-SVG components to keep the bundle small and match the editorial typography.",
        "Paired WebSocket realtime sync with offline dual-write persistence so workflows survive intermittent connectivity without losing edits.",
      ],
      metrics: [
        { label: "Database", value: "13 Tables + RLS" },
        { label: "Permissions", value: "5-Tier RBAC" },
        { label: "Visualizations", value: "Pure SVG" },
        { label: "Status", value: "Live on Vercel" },
      ],
      stack: ["React 19", "Vite", "Supabase Realtime", "PostgreSQL", "PLpgSQL", "Pure SVG"],
      repoUrl: "https://github.com/Kosis0/Company-Portal",
      repoLabel: "Kosis0/Company-Portal",
      liveUrl: "https://company-portal-kosi.vercel.app",
      liveLabel: "company-portal-kosi.vercel.app",
      image: "/projects/monolith.png",
    },
    {
      id: "nacos-attendance",
      title: "NACOS ABUAD Attendance",
      shortTitle: "NACOS ABUAD Attendance",
      tagline: "Frontend Lead for a 4-developer squad shipping a GPS-geofenced campus attendance PWA",
      category: "Leadership & Embedded",
      featured: true,
      showOnResume: true,
      year: "2026",
      role: "Frontend Lead (4-Dev Squad)",
      visibility: "private-org",
      visibilityLabel: "Private Org Repo",
      summary:
        "Leading the 4-developer frontend squad inside a multi-track university engineering team (Frontend, Backend, ML, and Data Analytics) for NACOS ABUAD. Owned the React + TypeScript + Vite mobile PWA architecture, Haversine GPS geofencing hook (useGeofence), WebRTC QR scanner, dual-sided Faculty Console, design tokens, and PR reviews.",
      resumeBullet:
        "Led 4-developer frontend squad in a cross-functional team (Frontend, Backend, ML, Data Analytics) for NACOS ABUAD; architected React/TypeScript/Vite mobile PWA, Haversine GPS geofencing (useGeofence), WebRTC QR scanner, faculty console, design tokens, and PR reviews.",
      problem:
        "Paper attendance sheets across large computing lectures invite proxy sign-ins and give lecturers no reliable, auditable record of attendance streaks or approved absences.",
      architecture: [
        "Installable mobile PWA built with React 18, TypeScript, Vite, and Tailwind CSS with standalone iOS/Android viewport behavior and inline SVG iconography.",
        "Core useGeofence verification hook computing Haversine distances, filtering GPS accuracy (±12m tolerance), and visualizing the 60m lecture-hall perimeter.",
        "Dual-sided workflows: Student check-in (schedule, live geofence radar, WebRTC QR scan, digital receipt, history) and Faculty Console with absence review.",
        "Shared UI primitive library and ABUAD design tokens structured so four frontend engineers could ship screens in parallel.",
      ],
      decisions: [
        "Defined reusable component primitives, screen boundaries, and PR review checklists upfront so teammates could work concurrently without merge collisions.",
        "Aligned API contracts and branch workflows across parallel frontend, backend, ml, and data-analytics squads inside NacosAbuad/Nacos-Attendance.",
      ],
      metrics: [
        { label: "Role", value: "Frontend Lead (4 Devs)" },
        { label: "Tracks", value: "FE · BE · ML · Data" },
        { label: "Geofence", value: "60m Haversine GPS" },
        { label: "Client", value: "Mobile PWA + Console" },
      ],
      stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "PWA", "Geofencing", "WebRTC QR"],
      repoLabel: "NacosAbuad/Nacos-Attendance",
      image: "/projects/nacos-home.png",
      secondaryImage: "/projects/nacos-geofence.png",
    },
    {
      id: "specwise",
      title: "Specwise",
      shortTitle: "Specwise",
      tagline: "Next.js 15 iPhone technical specification index and 4-way comparison matrix",
      category: "Frontend & Product",
      featured: true,
      showOnResume: false,
      year: "2026",
      role: "Frontend Engineer",
      visibility: "open-source",
      visibilityLabel: "Open Source · Live",
      summary:
        "Next.js 15 App Router hardware reference indexing 34 iPhone models with silicon identifiers, multi-facet filtering (series, ProMotion, USB-C, Apple Intelligence), an 8-year timeline, a 4-device comparison matrix with dynamic diff highlighting, and instant search.",
      resumeBullet:
        "Built Next.js 15 hardware specification index and 4-way side-by-side comparison engine with dynamic diff highlighting, instant search, and procedural device renders deployed on Vercel.",
      problem:
        "Comparing hardware differences across multiple phone generations usually requires jumping across cluttered spec sheets with poor side-by-side readability.",
      architecture: [
        "Next.js 15 App Router with static /iphone/[slug] profile pages, /compare matrix supporting up to 4 devices, and an interactive timeline.",
        "Multi-facet catalog filters and instant header search matching model names, chipsets, and regional hardware identifiers.",
        "Procedural CSS hardware renders with switchable color finishes and Dynamic Island / notch accuracy.",
      ],
      decisions: [
        "Used procedural renders and static generation so switching finishes and opening comparison presets feels instantaneous.",
        "Highlighted only differing rows and best-in-class metrics in /compare to reduce cognitive load.",
      ],
      metrics: [
        { label: "Catalog", value: "34 Models Indexed" },
        { label: "Comparison", value: "4-Way Diff Matrix" },
        { label: "Status", value: "Live on Vercel" },
      ],
      stack: ["Next.js 15", "TypeScript", "Tailwind CSS v4", "App Router"],
      repoUrl: "https://github.com/Kosis0/mock-phone--store",
      repoLabel: "Kosis0/mock-phone--store",
      liveUrl: "https://mock-phone-store.vercel.app",
      liveLabel: "mock-phone-store.vercel.app",
      image: "/projects/specwise.png",
    },
    {
      id: "mercato",
      title: "Mercato",
      shortTitle: "Mercato",
      tagline: "Multi-tenant e-commerce engine with /[tenant] isolation and NGN/USD Stripe checkout",
      category: "Full-Stack & Cloud",
      featured: true,
      showOnResume: true,
      year: "2026",
      role: "Full-Stack Architect",
      visibility: "open-source",
      visibilityLabel: "Open Source · Live",
      summary:
        "Multi-tenant commerce platform built with Next.js, Express.js 5, and Supabase PostgreSQL. Each merchant receives an isolated /[tenant] storefront with custom categories, flash-sale countdowns, verified customer reviews, stock-validated cart drawers, and dual-currency NGN/USD Stripe checkout.",
      resumeBullet:
        "Architected multi-tenant e-commerce platform (Next.js, Express.js, Supabase PostgreSQL) supporting dynamic /[tenant] storefronts, tenant boundary isolation, flash sales, and dual-currency NGN/USD Stripe checkout.",
      problem:
        "Independent merchants need isolated storefronts and both local Naira (₦) and USD checkout without provisioning separate infrastructure for every store.",
      architecture: [
        "Dynamic /[tenant] subpath routing resolving storefront branding, custom categories, and tenant-isolated PostgreSQL boundaries.",
        "Express.js 5 backend with Supabase PostgreSQL, merchant onboarding, analytics dashboards, and automatic review rating recalculation.",
        "Customer storefront featuring live flash-sale timers, product gallery modals, wishlist, stock-checked cart drawers, and dual-currency Stripe checkout.",
      ],
      decisions: [
        "Chose subpath tenant routing (/[tenant]) to simplify DNS and preview deployments while enforcing strict tenant isolation in SQL.",
        "Enforced cart stock limits and rating recalculations server-side so flash sales stay consistent under concurrent buyers.",
      ],
      metrics: [
        { label: "Tenancy", value: "/[tenant] + RLS" },
        { label: "Payments", value: "Stripe NGN / USD" },
        { label: "Status", value: "Live on Vercel" },
      ],
      stack: ["Next.js", "React 19", "Express.js 5", "Supabase", "PostgreSQL", "Stripe"],
      repoUrl: "https://github.com/Kosis0/multi-tenant-ecommerce",
      repoLabel: "Kosis0/multi-tenant-ecommerce",
      liveUrl: "https://multi-tenant-ecommerce-nine.vercel.app",
      liveLabel: "multi-tenant-ecommerce-nine.vercel.app",
      image: "/projects/mercato.png",
    },
    {
      id: "agentic-os",
      title: "Agentic OS v2",
      shortTitle: "Agentic OS v2",
      tagline: "Event-sourced Python FastAPI micro-kernel, wavefront DAG scheduler & MCP shell",
      category: "Systems & AI",
      featured: false,
      showOnResume: true,
      year: "2026",
      role: "Lead Architect",
      visibility: "open-source",
      visibilityLabel: "Open Source",
      summary:
        "Event-sourced multi-agent operating system connecting autonomous LLM swarms to a React 19 desktop shell. Built a Python FastAPI micro-kernel, wavefront DAG scheduler, 3-tier memory bus (L1 core, L2 recall, L3 SQLite vectors), MCP host, and HMAC-SHA256 HITL approval governance.",
      resumeBullet:
        "Built event-sourced multi-agent OS featuring a Python FastAPI micro-kernel, wavefront DAG scheduler, 3-tier memory bus (L1–L3 SQLite vectors), HMAC-SHA256 HITL security gate, MCP host, and React 19 desktop shell.",
      problem:
        "Linear LLM agent scripts lack deterministic concurrency, replayable audit logs, memory tiering, or cryptographic guardrails around destructive system tool calls.",
      architecture: [
        "Python FastAPI micro-kernel with WebSocket JSON-RPC multiplexer, topic pub/sub EventBus with trace propagation, and append-only SQLite EventStore + checkpoints.",
        "Wavefront DAG engine dispatching parallel workers (Research, Code/Tool Exec with 3x self-heal retry, Verification Critic, UI Synthesis).",
        "Three-tier memory subsystem (L1 core context, L2 recall, L3 vector store) + Universal Tool Bus with JSON-Schema validation and MCP stdio/HTTP host.",
        "Security Gate enforcing Tier 0/1/2 risk levels, HMAC-SHA256 approval tokens, and a React 19 Swarm Matrix + diff inspector.",
      ],
      decisions: [
        "Used an append-only event store and checkpoints so multi-agent runs can be audited and replayed deterministically.",
        "Enforced cryptographic HMAC approval tokens at the kernel gate rather than relying on prompt-level safety instructions.",
      ],
      metrics: [
        { label: "Scheduler", value: "Wavefront DAG" },
        { label: "Memory", value: "3-Tier (L1–L3)" },
        { label: "Security", value: "HMAC-SHA256 HITL" },
      ],
      stack: ["Python", "FastAPI", "React 19", "TypeScript", "SQLite Vectors", "MCP"],
      repoUrl: "https://github.com/Kosis0/agentic-os",
      repoLabel: "Kosis0/agentic-os",
    },
    {
      id: "valence-energy",
      title: "Valence Energy Terminal",
      shortTitle: "Valence Energy",
      tagline: "SCADA pipeline telemetry simulator, commodities ticker & ESG compliance dashboard",
      category: "Frontend & Product",
      featured: false,
      showOnResume: false,
      year: "2026",
      role: "Frontend Engineer",
      visibility: "open-source",
      visibilityLabel: "Open Source",
      summary:
        "High-density industrial operations terminal in React 18, TypeScript, and Recharts. Simulates real-time SCADA pipeline telemetry (pressure, flow velocity, vibration, Emergency Shutdown protocols), live Brent/WTI/LNG prices, ESG baselines, and RFP procurement workflows.",
      resumeBullet:
        "Engineered high-density SCADA energy telemetry terminal (React 18, TypeScript, Recharts) featuring live sensor simulation, Emergency Shutdown alerts, commodities feeds, ESG scoring, and RFP workflows.",
      problem:
        "Energy operations dashboards need to update high-frequency sensor streams alongside procurement and ESG views without frame drops or tangled state.",
      architecture: [
        "Dedicated simulation hooks (useScadaSimulation, useCommoditiesTicker) driving continuous telemetry and Emergency Shutdown (ESD) failsafe alerts.",
        "Seven modular operational views: Executive Dashboard, SCADA Center, Live Commodities, ESG Tracker, Asset Map, RFP Portal, and Energy Calculators.",
      ],
      decisions: [
        "Isolated ticking simulation hooks from static domain registries so unrelated terminal views avoid redundant re-renders.",
      ],
      metrics: [
        { label: "Telemetry", value: "SCADA + ESD" },
        { label: "Views", value: "7 Ops Modules" },
      ],
      stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Recharts"],
      repoUrl: "https://github.com/Kosis0/valence-energy-terminal",
      repoLabel: "Kosis0/valence-energy-terminal",
    },
    {
      id: "cookiepilot",
      title: "CookiePilot",
      shortTitle: "CookiePilot",
      tagline: "Natural-language MCP JSON-RPC 2.0 agent terminal & DeFi hub for Cookie Chain (SVM)",
      category: "Systems & AI",
      featured: false,
      showOnResume: false,
      year: "2026",
      role: "Full-Stack & AI Engineer",
      visibility: "open-source",
      visibilityLabel: "Open Source · Superteam Earn",
      summary:
        "Full-stack application for Cookie Chain (SVM) translating plain-English intent into auditable MCP JSON-RPC 2.0 tool calls (cookie-mcp), paired with DEX swap routing, concentrated liquidity (CLMM/DAMM) analytics, and a 1-click launchpad.",
      resumeBullet:
        "Created AI agent DeFi terminal for Cookie Chain (SVM) using MCP JSON-RPC 2.0 tool execution, DEX swap routing, concentrated liquidity analytics, and 1-click launchpad workflows.",
      problem:
        "DeFi tools split swap quotes, pool tick math, and token deployment across complex screens while opaque AI wrappers hide exact protocol parameters.",
      architecture: [
        "MCP agent terminal exposing live JSON-RPC 2.0 tool calls (cookie_swap_quote, cookie_pool_analytics, cookie_deploy_token) with explicit inline confirmation cards.",
        "DEX router with configurable slippage guards (0.1% / 0.5% / 1.0%) and a CLMM/DAMM concentrated liquidity return simulator.",
      ],
      decisions: [
        "Surfaced raw JSON-RPC diagnostic traces and explicit action-approval cards before dispatch so users inspect exact on-chain parameters.",
      ],
      metrics: [
        { label: "Protocol", value: "MCP JSON-RPC 2.0" },
        { label: "Program", value: "Superteam Earn" },
      ],
      stack: ["TypeScript", "MCP", "JSON-RPC 2.0", "SVM", "React"],
      repoUrl: "https://github.com/Kosis0/cookiepilot-capp",
      repoLabel: "Kosis0/cookiepilot-capp",
    },
    {
      id: "tradepro",
      title: "TradePro",
      shortTitle: "TradePro",
      tagline: "Zero-framework multi-asset trading terminal with order-book depth & margin engine",
      category: "Frontend & Product",
      featured: false,
      showOnResume: false,
      year: "2026",
      role: "Frontend Engineer",
      visibility: "open-source",
      visibilityLabel: "Open Source",
      summary:
        "Multi-asset trading interface across Forex, Crypto, Equities, and Indices built with vanilla ES6+ and CSS custom-property tokens. Features an order-book execution terminal, account equity/margin monitor, global market screener, and zero-FOUC theme switching.",
      resumeBullet:
        "Built zero-framework multi-asset trading terminal (ES6+, CSS design tokens) featuring interactive order-book depth, leverage/margin calculators, market screener, and zero-FOUC theme engine.",
      problem:
        "Demonstrating stateful real-time UI mechanics—order books, margin math, and flash-free theming—using only core browser primitives.",
      architecture: [
        "Multi-view vanilla ES6+ architecture (trade, dashboard, markets) sharing a single CSS custom-property token layer.",
        "Interactive limit/market execution panel, leverage and TP/SL calculators, live free-margin metrics, and pre-paint theme hydration.",
      ],
      decisions: [
        "Hydrated stored theme tokens prior to first paint to prevent dark/light flicker across static page transitions.",
      ],
      metrics: [
        { label: "Dependencies", value: "Zero (Vanilla ES6+)" },
        { label: "Markets", value: "FX · Crypto · Indices" },
      ],
      stack: ["JavaScript ES6+", "HTML5", "CSS Design Tokens"],
      repoUrl: "https://github.com/Kosis0/tradepro-trading-platform",
      repoLabel: "Kosis0/tradepro-trading-platform",
    },
    {
      id: "record-keeper",
      title: "RecordKeeper API",
      shortTitle: "RecordKeeper API",
      tagline: "FastAPI + SQLAlchemy 2.0 REST service with JWT Bearer auth, Bcrypt & Pytest suite",
      category: "Full-Stack & Cloud",
      featured: false,
      showOnResume: false,
      year: "2026",
      role: "Backend Engineer",
      visibility: "open-source",
      visibilityLabel: "Open Source",
      summary:
        "Python FastAPI REST service with SQLAlchemy 2.0 ORM, HS256 JWT Bearer authentication, Bcrypt password hashing, strict Pydantic validation, owner-scoped multi-user record isolation, interactive OpenAPI docs, and automated Pytest coverage.",
      resumeBullet:
        "Built secure FastAPI REST API with SQLAlchemy 2.0 ORM, JWT Bearer authentication, Bcrypt hashing, owner-scoped isolation, OpenAPI docs, and automated Pytest suites.",
      problem:
        "Multi-user APIs commonly suffer from broken object-level authorization when ownership checks are duplicated manually per route.",
      architecture: [
        "Centralized JWT Bearer verification middleware and Bcrypt salted hashing across auth routes.",
        "Owner-scoped SQLAlchemy 2.0 CRUD queries ensuring strict per-user read/write boundaries with automated Pytest verification.",
      ],
      decisions: [
        "Bound owner_id filtering directly into query helpers and exercised every auth and CRUD edge case via Pytest.",
      ],
      metrics: [
        { label: "Auth", value: "JWT HS256 + Bcrypt" },
        { label: "Testing", value: "Automated Pytest" },
      ],
      stack: ["Python", "FastAPI", "SQLAlchemy 2.0", "JWT", "Bcrypt", "Pytest"],
      repoUrl: "https://github.com/Kosis0/RecordKeeperAPI",
      repoLabel: "Kosis0/RecordKeeperAPI",
    },
    {
      id: "gokly-portal",
      title: "Gokly Oil & Gas Platform",
      shortTitle: "Gokly Oil & Gas",
      tagline: "Client portals & MISTDO/NUPRC compliance workflows for Niger Delta EPCI contractor",
      category: "Full-Stack & Cloud",
      featured: false,
      showOnResume: false,
      year: "2025–2026",
      role: "Software Engineering Intern",
      visibility: "production-client",
      visibilityLabel: "Commercial Internship",
      summary:
        "Web platforms and internal digital tools built during my internship at Gokly Oil & Gas Services Limited—an NUPRC-licensed EPCI contractor and NMDPRA-accredited MISTDO safety training consultant. Built client portals, technical service dashboards, and compliance record workflows.",
      resumeBullet:
        "Developed full-stack client portals, technical service dashboards, and NUPRC/MISTDO compliance workflows for Gokly Oil & Gas Services using React, TypeScript, Express.js, and PostgreSQL.",
      problem:
        "Safety training documentation and client service inquiries were tracked across disconnected spreadsheets, slowing operational audits.",
      architecture: [
        "Full-stack application using React, TypeScript, Tailwind CSS, Node.js/Express, and PostgreSQL.",
        "Responsive service catalog dashboards, client engagement portals, and structured MISTDO/NUPRC compliance tracking.",
      ],
      decisions: [
        "Prioritized clean mobile-friendly operational forms so both field personnel and office teams could submit and audit compliance records reliably.",
      ],
      metrics: [
        { label: "Sector", value: "EPCI & MISTDO" },
        { label: "Role", value: "SWE Intern" },
      ],
      stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
    },
    {
      id: "autonomous-robotics",
      title: "Autonomous Robotics & UART Telemetry",
      shortTitle: "Autonomous Robotics",
      tagline: "Arduino C++ obstacle-avoidance vehicle with ultrasonic arrays & Python UART logging",
      category: "Leadership & Embedded",
      featured: false,
      showOnResume: false,
      year: "2024",
      role: "Embedded Systems Builder",
      visibility: "hardware-lab",
      visibilityLabel: "Hardware Lab · ABUAD",
      summary:
        "Prototyped and programmed autonomous obstacle-avoidance robotic vehicles using Arduino microcontrollers, ultrasonic sensor arrays, and motor PWM drivers, paired with a Python UART serial logger for real-time kinematic diagnostics.",
      resumeBullet:
        "Programmed Arduino C++ autonomous obstacle-avoidance vehicle with ultrasonic sensor arrays, PWM motor drivers, and real-time Python UART serial telemetry diagnostics.",
      problem:
        "Tuning closed-loop obstacle avoidance on bare microcontrollers is guesswork without synchronized sensor and motor-PWM telemetry.",
      architecture: [
        "Arduino C++ control firmware polling ultrasonic arrays, computing steering vectors, and modulating H-bridge PWM motor drivers.",
        "Python UART serial telemetry pipeline logging timestamped distance and actuator frames for diagnostic tuning.",
      ],
      decisions: [
        "Kept telemetry framed and lightweight over UART so diagnostic logging never stalled the ultrasonic polling loop.",
      ],
      metrics: [
        { label: "Firmware", value: "Arduino C++ / PWM" },
        { label: "Diagnostics", value: "Python UART Serial" },
      ],
      stack: ["C++", "Arduino", "Ultrasonic Sensors", "PWM Drivers", "Python UART"],
    },
  ] as ProjectItem[],
  capabilities: [
    {
      id: "systems-ai",
      title: "Systems, Rust & Edge-AI",
      items: [
        "Rust & WebAssembly (WASM)",
        "Tauri v2 Desktop & Mobile",
        "MediaPipe Edge-AI & Web Workers",
        "Python FastAPI Micro-Kernels",
        "Wavefront DAG Scheduling",
        "Model Context Protocol (MCP)",
        "SQLite Vector & Event Stores",
        "XChaCha20-Poly1305 & HMAC-SHA256",
      ],
    },
    {
      id: "frontend-product",
      title: "Frontend & Product",
      items: [
        "TypeScript (Strict Mode)",
        "React 19 & Next.js 15",
        "Vite & Mobile PWA Architecture",
        "Tailwind CSS v4 & Design Tokens",
        "WCAG 2.2 AA / AAA Accessibility",
        "Handcrafted Pure-SVG Charts",
        "Playwright E2E & Vitest",
        "Core Web Vitals & Print CSS",
      ],
    },
    {
      id: "backend-cloud",
      title: "Backend & Data",
      items: [
        "PostgreSQL & PLpgSQL",
        "Supabase Auth, RLS & Realtime",
        "Node.js & Express.js 5",
        "SQLAlchemy 2.0 & Pydantic",
        "Multi-Tenant Schema Isolation",
        "Stripe NGN / USD Webhooks",
        "JWT Bearer Auth & Bcrypt",
        "Pytest & GitHub Actions CI",
      ],
    },
    {
      id: "leadership-embedded",
      title: "Leadership & Embedded",
      items: [
        "Frontend Squad Lead (4 Devs)",
        "PR Reviews & Design Systems",
        "Cross-Squad Sync (FE / BE / ML)",
        "Haversine GPS Geofencing",
        "Arduino C++ Firmware",
        "Ultrasonic Sensor Arrays",
        "Motor PWM Drivers",
        "Python UART Telemetry",
      ],
    },
  ] as CapabilityGroup[],
  experiences: [
    {
      id: "nacos-lead",
      period: "2026 — Present",
      title: "Frontend Lead, Institutional Attendance System",
      organization: "NACOS ABUAD",
      location: "Afe Babalola University, Nigeria",
      type: "Leadership",
      summary:
        "Leading a 4-developer frontend squad inside a cross-functional university engineering team spanning Frontend, Backend, ML, and Data Analytics tracks.",
      highlights: [
        "Architected the React 18, TypeScript, and Vite mobile PWA shell, ABUAD design tokens, and reusable inline-SVG component library.",
        "Engineered the core useGeofence Haversine GPS boundary hook (60m zone with ±12m accuracy filtering), WebRTC QR check-in flow, and dual-sided Faculty Console.",
        "Managed pull-request reviews, task scoping, and API contract alignment across four parallel engineering tracks.",
      ],
    },
    {
      id: "gokly-intern",
      period: "2025 — Present",
      title: "Software Engineering & Web Systems Intern",
      organization: "Gokly Oil and Gas Services Limited",
      location: "Bayelsa / Niger Delta, Nigeria",
      type: "Internship",
      summary:
        "Developing web platforms and internal operational software for an NUPRC-licensed EPCI contractor and NMDPRA-accredited MISTDO safety training consultant.",
      highlights: [
        "Built client engagement portals, technical service dashboards, and compliance tracking workflows in React, TypeScript, Express.js, and PostgreSQL.",
        "Replaced manual spreadsheet-based compliance tracking with structured relational records.",
      ],
    },
    {
      id: "independent-systems",
      period: "2024 — Present",
      title: "Independent Systems & Full-Stack Builder",
      organization: "Open Source (@Kosis0)",
      location: "Remote",
      type: "Independent",
      summary:
        "Designing, testing, and shipping open-source software across Rust/WASM clinical biomechanics, multi-agent runtimes, realtime ERPs, and multi-tenant commerce.",
      highlights: [
        "Built KINESIS v3 (7-crate Rust/WASM + Tauri v2 + MediaPipe Edge-AI + Supabase RLS) verified with 54,000-frame soak testing and WCAG 2.2 AAA checks.",
        "Deployed MONOLITH ERP, Specwise, and Mercato live on Vercel backed by Supabase PostgreSQL and Stripe.",
      ],
    },
    {
      id: "rolof-intern",
      period: "2024",
      title: "Software Development & Systems Intern",
      organization: "Rolof Institute of Management & Technology (Rolof Academy)",
      location: "Warri, Delta State, Nigeria",
      type: "Internship",
      summary:
        "Software development, relational database design, and IT infrastructure support at Warri's pioneer NBTE-accredited technology institute.",
      highlights: [
        "Designed normalized SQL schemas and built web interfaces for student information workflows.",
        "Supported campus software deployments and technical infrastructure maintenance.",
      ],
    },
    {
      id: "abuad-cs",
      period: "Expected Oct 2027",
      title: "B.Sc. in Computer Science",
      organization: "Afe Babalola University (ABUAD)",
      location: "Ado-Ekiti, Nigeria",
      type: "Education",
      summary:
        "Undergraduate computer science curriculum grounding applied software and hardware work in core theory.",
      highlights: [
        "Coursework: Data Structures & Algorithms, Software Engineering, Object-Oriented Programming, Database Management Systems, Computer Architecture, and Net-Centric Computing.",
        "Built autonomous Arduino C++ obstacle-avoidance vehicles with Python UART telemetry in the systems lab.",
      ],
    },
  ] as ExperienceItem[],
  notes: [
    {
      slug: "kinesis-rust-wasm-engine",
      title: "Single-Source-of-Truth Rust/WASM Biomechanics & On-Device Vision in KINESIS v3",
      category: "Systems & Rust/WASM",
      date: "Dec 2026",
      readTime: "5 min read",
      summary:
        "Why KINESIS v3 compiles a 7-crate Rust engine to both native Tauri v2 and a browser Vision Web Worker—keeping camera frames on-device while syncing structured progress via Supabase RLS.",
      repoUrl: "https://github.com/Kosis0/kinesis-rehab",
      repoLabel: "Kosis0/kinesis-rehab",
      stack: ["Rust", "WebAssembly", "Tauri v2", "MediaPipe", "Supabase RLS"],
      sections: [
        {
          heading: "1. The Drift Problem in Cross-Platform Movement Software",
          paragraphs: [
            "Movement tracking apps typically split math between a JavaScript browser layer and a native desktop or mobile backend. Once joint angle filters, repetition state machines, or dosing heuristics diverge even slightly between targets, regressions become nearly impossible to reproduce.",
            "In KINESIS v3, all biomechanics, inverse kinematics, and progression math live in a single pure-Rust Cargo workspace (kinesis-ik, kinesis-core, kinesis-rx, kinesis-sim). The exact same Rust code compiles to native instructions inside Tauri v2 and to WebAssembly loaded inside a dedicated Vision Web Worker.",
          ],
          diagram: `[Camera Frame] ──► Vision Web Worker (1-slot drop-oldest)
                       │
                       ├─► MediaPipe Pose/Hand (SHA-256 pinned local model)
                       ├─► kinesis-ik (WASM: rigid-bone IK + joint clamps)
                       └─► kinesis-core (WASM: filtering + rep metrics)
                                   │
          ┌────────────────────────┴────────────────────────┐
          ▼                                                 ▼
  Local Encrypted Vault (KVLT v2)               Supabase Cloud-First Sync
  XChaCha20-Poly1305 + HMAC audit               PKCE Auth + RLS Postgres`,
        },
        {
          heading: "2. Rigid-Bone IK & Zero-Webcam Deterministic Verification",
          paragraphs: [
            "Raw 2D/3D pose landmarks jitter and occasionally teleport when limbs cross or partially occlude. kinesis-ik locks subject-specific bone segment lengths and clamps angles to physiological joint limits before metrics reach the UI.",
            "To test regressions without standing in front of a webcam, kinesis-sim generates deterministic synthetic motion trajectories for 5 clinical personas. Both native Rust tests and Node WASM parity tests assert identical outputs across targets, backed by a 54,000-frame Vision/WASM soak run.",
          ],
          bullets: [
            "1-slot drop-oldest backpressure in the Vision Web Worker ensures stale frames never queue up under CPU pressure.",
            "MediaPipe model binaries are verified against models/manifest.json using SHA-256 checksums before worker initialization (fail-closed).",
            "Exercise definitions live in a declarative JSON Protocol DSL validated with both AJV and Rust serde.",
          ],
        },
        {
          heading: "3. Privacy Boundaries: On-Device Vision + Cloud-First Account Sync",
          paragraphs: [
            "Raw camera frames and pose landmarks never leave the user's device. Only structured account telemetry (profiles, completed sessions, daily check-ins, and standardized PROM scores) syncs to Supabase Postgres protected by Row-Level Security policies and an authenticated GDPR Art. 17 delete-account Edge Function.",
            "For native desktop offline storage, kinesis-vault seals an in-memory SQLite database inside 64 KiB padded XChaCha20-Poly1305 frames with an OS Keyring DEK and keyed HMAC-SHA256 audit chain—leaving zero plaintext database files on disk.",
          ],
        },
      ],
      takeaways: [
        "Compiling one Rust workspace to both Native and WASM eliminates cross-platform algorithm drift.",
        "Deterministic synthetic personas (kinesis-sim) turn hard-to-reproduce camera bugs into repeatable CI checks.",
        "Separating on-device vision compute from RLS-protected structured cloud sync gives users cross-device continuity without sacrificing video privacy.",
      ],
    },
    {
      slug: "agentic-os-wavefront-dag",
      title: "Event-Sourced Python Micro-Kernels & Wavefront DAG Scheduling in Agentic OS v2",
      category: "AI Systems",
      date: "Sep 2026",
      readTime: "4 min read",
      summary:
        "How Agentic OS v2 replaces fragile sequential agent loops with an append-only event store, concurrent wavefront DAG execution, 3-tier memory, and HMAC-signed Human-in-the-Loop governance.",
      repoUrl: "https://github.com/Kosis0/agentic-os",
      repoLabel: "Kosis0/agentic-os",
      stack: ["Python", "FastAPI", "React 19", "SQLite Vectors", "MCP"],
      sections: [
        {
          heading: "1. Moving Beyond Linear Prompt Loops",
          paragraphs: [
            "Most prototype AI agent demos run a blocking while loop that mutates opaque in-memory state and fires shell or API tools with minimal oversight. When a step fails halfway through, there is no replayable audit log and no safe boundary between read-only research and destructive actions.",
            "Agentic OS v2 models orchestration like a micro-kernel. A React 19 desktop shell communicates over a WebSocket JSON-RPC multiplexer with a FastAPI kernel built around an explicit EventBus, append-only SQLite EventStore, and checkpointed Graph Engine.",
          ],
          diagram: `React 19 Shell (Chat · Swarm Matrix · HITL Diff Modal)
        │  WebSocket JSON-RPC
        ▼
FastAPI Micro-Kernel ──► EventBus (pub/sub + trace IDs) ──► SQLite EventStore
        │
        ▼
Wavefront DAG Scheduler ──► [Research] [Code/Tool x3] [Critic] [UI Synth]
        │
        ├──► 3-Tier Memory (L1 Core · L2 Recall · L3 Vector)
        └──► Security Gate (Tier 0/1/2 + HMAC-SHA256 Approval Token)`,
        },
        {
          heading: "2. Wavefront DAG Execution & Three-Tier Memory",
          paragraphs: [
            "When the Kernel Orchestrator decomposes an objective into a task graph, independent nodes execute concurrently in wavefronts while dependent nodes wait on upstream artifacts. Specialized workers—Research, Code/Tool Execution (with 3x self-heal retry), Verification Critic, and UI Synthesis—publish typed events back onto the bus.",
            "Context stays bounded through a three-tier memory architecture: hot working context in L1 core, recent episodic history in L2 recall, and semantic retrieval over L3 SQLite vectors—exposing external capabilities cleanly through a Model Context Protocol (MCP) host.",
          ],
        },
        {
          heading: "3. Cryptographic Least-Agency HITL Governance",
          paragraphs: [
            "Tool calls pass through a Security Gate categorized into Tier 0 (safe read), Tier 1 (scoped mutation), and Tier 2 (high-impact system actions). High-impact calls pause execution, render a diff inspector in the React shell, and require a short-lived HMAC-SHA256 approval token before the Sandbox Manager executes the action.",
          ],
          bullets: [
            "Append-only EventStore records enable time-travel debugging inside the Swarm Matrix UI.",
            "Universal Tool Bus validates every call against JSON Schema and enforces per-tool rate limits.",
            "Sandbox Manager cascades execution isolation (docker -> wasm -> process) based on host capability.",
          ],
        },
      ],
      takeaways: [
        "Event sourcing turns chaotic multi-agent runs into inspectable, replayable execution traces.",
        "Wavefront DAG scheduling reduces wall-clock latency while keeping worker responsibilities cleanly decoupled.",
        "Enforcing HMAC-signed approval tokens at the kernel gate prevents prompt injection from escalating privileges.",
      ],
    },
    {
      slug: "multi-tenant-rls-architecture",
      title: "Multi-Tenant Isolation, Supabase RLS & Realtime State in Mercato and MONOLITH",
      category: "Databases & Full-Stack",
      date: "Dec 2026",
      readTime: "4 min read",
      summary:
        "Practical lessons from two PostgreSQL-backed systems: subpath multi-tenant commerce with NGN/USD Stripe checkout in Mercato, and 13-table realtime RBAC in MONOLITH ERP.",
      repoUrl: "https://github.com/Kosis0/Company-Portal",
      repoLabel: "Kosis0/Company-Portal",
      stack: ["PostgreSQL", "Supabase RLS", "Next.js", "React 19", "Stripe"],
      sections: [
        {
          heading: "1. Enforce Boundaries at the Database, Not Just the UI",
          paragraphs: [
            "In both multi-tenant marketplaces and enterprise ERPs, hiding a button in React is presentation—not security. A leaked route parameter or replayed API request should never return another tenant's catalog or another department's payroll records.",
            "In MONOLITH ERP, 13 relational PostgreSQL tables enforce foreign-key integrity alongside Supabase Row-Level Security (RLS) policies mapped to a 5-tier authority model (Staff through C-Suite). Even with live WebSocket realtime subscriptions enabled across devices, clients only receive rows their policy permits.",
          ],
          diagram: `Request / WebSocket Sub
        │
        ├─► Mercato: /[tenant] route ──► Express API ──► Tenant-scoped SQL/RLS
        │                                    └─► Stripe Checkout (NGN ₦ / USD $)
        │
        └─► MONOLITH: React 19 + Offline Dual-Write
                             │
                             ▼
            Supabase Realtime + 13 Postgres Tables (5-Tier RBAC RLS)`,
        },
        {
          heading: "2. Subpath Tenant Routing & Dual-Currency Checkout in Mercato",
          paragraphs: [
            "Mercato resolves independent merchant storefronts dynamically via /[tenant] routes in Next.js App Router, avoiding wildcard DNS overhead during onboarding while maintaining isolated merchant settings, custom categories, flash-sale windows, and inventory.",
            "To support both Nigerian and international buyers cleanly, Mercato integrates dual-currency Stripe checkout (₦ NGN and $ USD) paired with stock-limit validation in the cart drawer and automatic rating recalculation when verified customer reviews are submitted.",
          ],
        },
        {
          heading: "3. Keeping Dashboards Fast Without Dependency Bloat",
          paragraphs: [
            "Enterprise apps frequently bog down under heavy UI and charting libraries. In MONOLITH, replacing third-party chart packages with handcrafted pure-SVG Bezier curves, interactive donuts, and grouped bar charts cut bundle weight while keeping visual typography consistent with the rest of the workspace.",
          ],
          bullets: [
            "Always combine application-layer checks with database-layer RLS policies for defense in depth.",
            "Pair realtime WebSocket subscriptions with graceful offline persistence so flaky mobile networks do not drop in-progress updates.",
            "Pure SVG data visualizations are often simpler and lighter than fighting heavyweight chart wrappers when designs are well-defined.",
          ],
        },
      ],
      takeaways: [
        "Database-level RLS turns multi-tenant and RBAC isolation into an invariant rather than a convention.",
        "Subpath /[tenant] routing keeps merchant onboarding and Vercel deployments frictionless.",
        "Zero-dependency pure-SVG analytics keep enterprise dashboards fast and visually cohesive.",
      ],
    },
  ] as EngineeringNote[],
}
