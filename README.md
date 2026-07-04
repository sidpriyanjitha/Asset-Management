# AssetForge Pro

AssetForge Pro is a polished enterprise asset management portfolio app for IT, service desk, application support, and junior systems engineering roles.

## Features

- Supabase-ready authentication, protected routes, demo login, and role switching.
- Executive dashboard with asset, warranty, inventory, maintenance, cost, trend, and activity insights.
- Asset CRUD flow, advanced filters, TanStack Table sorting/pagination, CSV export, QR/barcode display, detail pages, and storage placeholders.
- Employee profiles, assigned assets, department/location summaries, check-in/check-out workflow, maintenance, warranty, inventory, notifications, audit logs, reports, and mocked AI assistant.
- Light/dark mode, command palette, sticky action bars, responsive layout, loading/error-ready architecture, React Query service layer, React Hook Form + Zod validation, Recharts, Framer Motion, Lucide icons, and Sonner toasts.

## Demo Credentials

- Email: `admin@assetforge.demo`
- Password: `AssetForge123!`

The demo login stores a local demo session so the portfolio runs without a live Supabase project.

## Setup

```bash
npm install
npm run dev
```

Create `.env` from `.env.example` when connecting Supabase:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Run `supabase/seed.sql`.
4. Create Storage buckets named `asset-images`, `asset-documents`, and `warranty-documents`.
5. Add the URL and anon key to `.env`.

The schema includes `profiles`, `employees`, `departments`, `locations`, `assets`, `asset_assignments`, `maintenance_records`, `warranties`, `inventory_items`, `inventory_transactions`, `suppliers`, `notifications`, `audit_logs`, and `documents`, with RLS policies and indexes.

## Vercel Deployment

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Use build command `npm run build` and output directory `dist`.

## Screenshots

Add screenshots here after deployment:

- Dashboard
- Asset management
- Asset detail
- Check-in / check-out
- AI assistant
