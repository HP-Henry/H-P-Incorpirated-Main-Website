# H/P Incorporated website

Vite + React site with a separate Supabase-backed employee workspace.

## Run locally

1. Copy `.env.example` to `.env.local` and add your Supabase project URL and publishable key.
2. In the Supabase dashboard, run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
3. Create employee sign-in accounts in Supabase Authentication.
4. Assign `employee`/`admin` roles and departments to their profiles using the SQL example at the bottom of the schema file.
5. Run `npm install` and `npm run dev`.
6. Visit the Vite URL for the main site. Use its **Employee workspace** button, or open `/employee.html`.

The main site retains its existing Account tabs, including **Bonus websites**. The employee hub adds a separate database-backed sign-in, team directory, department task board with assignment, due dates and priority, task progress, password reset, and admin announcements.

## Deploy

Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as build environment variables on the hosting provider, then run `npm run build`. The Vite build includes both `index.html` and `employee.html`.

The publishable/anon key is intended for browser use. Never put a Supabase service-role/secret key in this app. Row-level security in `supabase/schema.sql` protects employee data. The old prototype account system in the main app still uses browser storage; use the new Employee workspace for database-backed employee authentication.
