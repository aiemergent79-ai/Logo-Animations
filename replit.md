# Ali Hajvery Homeopathic Clinic

## Overview

Full-stack clinic management system for Ali Hajvery Homeopathic Clinic, Lahore. Includes a public website and a full admin dashboard.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion
- **API framework**: Express 5 with session auth
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (zod/v4), drizzle-zod
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Routing**: wouter
- **Icons**: lucide-react, react-icons

## Public Website Pages

- `/` — Home page (hero, services, testimonials, contact preview)
- `/about` — About clinic and Dr. Muhammad Adeel
- `/services` — Homeopathic treatments and services
- `/contact` — Contact form + clinic info

## Admin Dashboard (protected)

- Login: email `Adeelakram71092@gmail.com` / password `admin123`
- `/admin` — Dashboard overview (stats + recent activity)
- `/admin/patients` — Patient management CRUD
- `/admin/appointments` — Appointment tracking
- `/admin/prescriptions` — Prescription system
- `/admin/billing` — Billing and payment records
- `/admin/inventory` — Medicine stock management
- `/admin/messages` — Contact inbox

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Artifacts

- **clinic** (`/`) — React + Vite frontend
- **api-server** (`/api`) — Express backend with sessions

## Database Tables

- `patients` — patient records
- `appointments` — clinic appointments
- `prescriptions` — prescription history
- `billing` — payment records
- `inventory` — medicine stock
- `contact_messages` — public contact form submissions

## Notes

- Firebase is NOT used. Backend uses Express + PostgreSQL.
- Admin credentials are hardcoded (can be made configurable later).
- Session secret is stored in `SESSION_SECRET` env var.
