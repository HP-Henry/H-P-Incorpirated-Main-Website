create table if not exists public.favorite_products (
  user_id uuid not null references public.profiles(id) on delete cascade,
  slug text not null check(char_length(slug) between 1 and 120),
  saved_at timestamptz not null default now(),
  primary key(user_id,slug)
);

create table if not exists public.account_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  theme text not null default 'light' check(theme in ('light','dark','system')),
  notifications boolean not null default true,
  email_updates boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.favorite_products enable row level security;
alter table public.account_preferences enable row level security;

drop policy if exists "Users manage own favorites" on public.favorite_products;
create policy "Users manage own favorites" on public.favorite_products
for all to authenticated
using (user_id=(select auth.uid()))
with check (user_id=(select auth.uid()));

drop policy if exists "Users manage own preferences" on public.account_preferences;
create policy "Users manage own preferences" on public.account_preferences
for all to authenticated
using (user_id=(select auth.uid()))
with check (user_id=(select auth.uid()));

grant select,insert,delete,update on public.favorite_products to authenticated;
grant select,insert,update on public.account_preferences to authenticated;
