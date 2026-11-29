# H/P Incorporated

Vite + React site for the H/P digital portfolio, personal accounts and careers, and a private employee workspace.

## Local preview

1. Copy `.env.example` to `.env.local`; add the Supabase project URL and publishable key.
2. Run the SQL in `supabase/schema.sql` in the Supabase SQL Editor.
3. Create employee/admin logins using Supabase Authentication. Assign roles through the SQL Editor; there is no hard-coded local administrator account.
4. Install dependencies with `npm install`, then run `npm run dev`.
5. Open the Vite URL. `index.html` is the portfolio, `about.html` describes H/P, `accounts.html` contains personal account/careers/Bonus Websites tabs, and `employee.html` is the employee workspace.

## Employee features

Department and direct messages, team spaces, tasks and assignments, a multi-language editor, sandboxed HTML/JS/CSS preview, private file sharing, announcements, rank barcode customization, separated personal-account administration, job postings and application review.

The editor provides language modes for common web and software languages; it only executes HTML/CSS/JavaScript in a sandboxed iframe. Other languages are editable and saved, but need a separate compiler service to run. File uploads are private and capped at 20 MB. The employee area uses Supabase Auth and Row Level Security.

## Deploy on Vercel

Import this GitHub repository into Vercel and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as build environment variables. Build command: `npm run build`; output: `dist`. Do not deploy or commit a Supabase service-role/secret key. Configure Supabase Auth redirect URLs for your development and Vercel domains.

The legacy main-site account prototype remains in `App.jsx`, but the Accounts and Employee area navigation buttons now lead to the database-backed portals. The old local employee hint is hidden, and the hard-coded browser test credentials are not used by the new Employee workspace.
