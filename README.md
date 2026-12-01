# H/P Incorpirated

Vite + React website for the H/P digital portfolio, personal accounts, careers and employee workspace.

## After updating the project

1. Run `supabase/schema.sql` in Supabase.
2. Run `supabase/personal-account-extras.sql` to enable saved products and preferences.
3. In Supabase Authentication settings, enable **Confirm email** and add your StackBlitz, local and Vercel URLs to redirect URLs.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel and locally.
5. Run `npm install && npm run build`.

Every product detail page now includes ten additional subtabs: Features, Use cases, Screenshots, FAQs, Accessibility, Privacy, Updates, Pricing, Support and Roadmap.

Personal accounts include saved products, browser activity scores, preference controls and existing jobs, applications and bonus websites.

The name is standardized as **H/P Incorpirated** across new and existing visible pages by both static text and a runtime name normalizer.
