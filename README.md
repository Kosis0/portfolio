# Kosi Udeh — Full-Stack & Systems Engineer Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-portfolio--lac--seven--pykd0ipign.vercel.app-09090B?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-lac-seven-pykd0ipign.vercel.app)
[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![GitHub](https://img.shields.io/badge/GitHub-@Kosis0-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Kosis0)

The engineering portfolio, architecture journal, and printable CV of **Kosi Udeh (Udeh Kosisochukwu Emmanuel)** — Computer Science undergraduate at **Afe Babalola University (ABUAD, Expected October 2027)**, **Frontend Lead** for the **NACOS ABUAD Attendance** squad, and **Software Engineering Intern** at **Gokly Oil & Gas Services**.

- **Live Portfolio:** [https://portfolio-lac-seven-pykd0ipign.vercel.app](https://portfolio-lac-seven-pykd0ipign.vercel.app)
- **Printable CV:** `/resume` (ATS-friendly 1-page `@media print` layout)
- **Engineering Notes:** `/writing/[slug]` (statically generated architecture deep dives)

---

## Selected Systems Roster

| System | Domain | Highlights | Links |
| :--- | :--- | :--- | :--- |
| **KINESIS v3** | Systems & Edge-AI | 7-crate Rust/WASM clinical biomechanics & rigid-bone IK engine, Tauri v2, React 19, on-device MediaPipe, XChaCha20-Poly1305 vault, Supabase RLS, WCAG 2.2 AAA, 54k-frame soak | [Code](https://github.com/Kosis0/kinesis-rehab) |
| **MONOLITH ERP** | Full-Stack & Cloud | React 19, Vite, Supabase PostgreSQL Realtime (13 tables + RLS), 5-tier RBAC, pure-SVG analytics, supply chain & org chart | [Live](https://company-portal-kosi.vercel.app) · [Code](https://github.com/Kosis0/Company-Portal) |
| **NACOS ABUAD Attendance** | Leadership & PWA | **Frontend Lead** (4-dev squad across FE/BE/ML/Data); React + TypeScript + Vite PWA, 60m Haversine GPS geofence radar, WebRTC QR check-in, Faculty Console | Private Org Repo |
| **Agentic OS v2** | Systems & AI | Event-sourced FastAPI micro-kernel, wavefront DAG scheduler, 3-tier memory bus (L1–L3 SQLite vectors), HMAC-SHA256 HITL governance, MCP host, React 19 shell | [Code](https://github.com/Kosis0/agentic-os) |
| **Specwise** | Frontend & Product | Next.js 15 App Router hardware specification index, 4-device side-by-side comparison matrix, procedural 3D CSS renders | [Live](https://mock-phone-store.vercel.app) · [Code](https://github.com/Kosis0/mock-phone--store) |
| **Mercato** | Full-Stack & Cloud | Dynamic `/[tenant]` multi-tenant e-commerce with Express.js 5, Supabase PostgreSQL isolation, flash sales, dual-currency NGN/USD Stripe checkout | [Live](https://multi-tenant-ecommerce-nine.vercel.app) · [Code](https://github.com/Kosis0/multi-tenant-ecommerce) |
| **Valence Energy** | Frontend & Telemetry | React 18, TypeScript, Recharts SCADA pipeline simulation, Emergency Shutdown alerts, live commodities ticker, ESG scoring, RFP workflows | [Code](https://github.com/Kosis0/valence-energy-terminal) |
| **CookiePilot** | AI & DeFi (SVM) | Natural-language MCP JSON-RPC 2.0 agent terminal (`cookie-mcp`), DEX swap routing, CLMM/DAMM liquidity analytics | [Code](https://github.com/Kosis0/cookiepilot-capp) |
| **TradePro** | Frontend & Fintech | Zero-framework ES6+ multi-asset trading terminal, live order-book depth, leverage/margin calculators, zero-FOUC CSS design tokens | [Code](https://github.com/Kosis0/tradepro-trading-platform) |
| **RecordKeeper API** | Backend Reliability | Python FastAPI, SQLAlchemy 2.0 ORM, JWT Bearer auth + Bcrypt hashing, owner-scoped isolation, OpenAPI docs, Pytest suite | [Code](https://github.com/Kosis0/RecordKeeperAPI) |
| **Gokly Oil & Gas Portal** | Commercial System | Client engagement portals, service dashboards, and NUPRC/MISTDO compliance workflows (React, TypeScript, Express, PostgreSQL) | Production Client |
| **Autonomous Robotics** | Embedded Hardware | Arduino C++ obstacle-avoidance vehicle, ultrasonic arrays, PWM motor drivers, Python UART serial telemetry | ABUAD Lab |

---

## Architecture Highlights

- **Single Typed Source of Truth:** All portfolio sections, case-study modals, printable `/resume` entries, and `/writing/[slug]` essays read from `data/portfolio-data.ts`.
- **Live Cached GitHub Integration:** `lib/github.ts` fetches `@Kosis0` metrics with `revalidate: 3600` and a 4-second abort timeout, falling back seamlessly to a verified snapshot when offline or rate-limited.
- **Swiss / Editorial Monograph UI:** Warm archival paper light mode (`#F6F5F0`) with matte charcoal dark mode (`#111110`), `Instrument Serif` + `Inter` + `JetBrains Mono` via `next/font/google`, real screenshots of live deployed systems (`MONOLITH`, `Specwise`, `Mercato`, `NACOS ABUAD`), a keyboard-first `⌘K` command palette, and native `<dialog>` case-study reading sheets.
- **Strict Type Safety:** Built with `strict: true` and zero build-error suppression in `next.config.mjs`.

---

## Local Development

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm typecheck   # tsc --noEmit
pnpm build       # Production Next.js build
```

---

## Contact

- **Email:** [kosiudeh627@gmail.com](mailto:kosiudeh627@gmail.com)
- **GitHub:** [@Kosis0](https://github.com/Kosis0)
- **WhatsApp:** [+234 911 795 0895](https://wa.me/2349117950895)
- **Phone:** [+234 707 107 0282](tel:+2347071070282)
