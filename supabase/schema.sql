create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null,
  role text not null default 'member' check (role in ('member', 'employee', 'admin')),
  department text,
  created_at timestamptz not null default now()
);

create table if not exists public.employee_tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 140),
  description text not null default '' check (char_length(description) <= 2000),
  status text not null default 'open' check (status in ('open', 'in_progress', 'done')),
  priority text not null default 'normal' check (priority in ('normal', 'high', 'urgent')),
  department text,
  assigned_to uuid references public.profiles (id) on delete set null,
  created_by uuid not null references public.profiles (id),
  due_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 140),
  body text not null check (char_length(body) between 1 and 4000),
  department text,
  created_by uuid not null references public.profiles (id),
  created_at timestamptz not null default now()
);

create index if not exists profiles_department_idx on public.profiles (department);
create index if not exists employee_tasks_department_idx on public.employee_tasks (department);
create index if not exists employee_tasks_assigned_to_idx on public.employee_tasks (assigned_to);
create index if not exists employee_tasks_created_at_idx on public.employee_tasks (created_at desc);
create index if not exists announcements_department_idx on public.announcements (department);
create index if not exists announcements_created_at_idx on public.announcements (created_at desc);

create or replace function public.my_workspace_role()
returns text language sql stable security definer set search_path = ''
as $$ select role from public.profiles where id = (select auth.uid()) $$;

create or replace function public.my_workspace_department()
returns text language sql stable security definer set search_path = ''
as $$ select department from public.profiles where id = (select auth.uid()) $$;

create or replace function public.is_workspace_admin()
returns boolean language sql stable security definer set search_path = ''
as $$ select coalesce(public.my_workspace_role() = 'admin', false) $$;

create or replace function public.create_profile_for_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, username, role)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'username', ''), split_part(coalesce(new.email, 'new-user'), '@', 1)),
    'member'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists create_profile_after_signup on auth.users;
create trigger create_profile_after_signup
after insert on auth.users
for each row execute procedure public.create_profile_for_new_user();

alter table public.profiles enable row level security;
alter table public.employee_tasks enable row level security;
alter table public.announcements enable row level security;

grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant select, insert on public.employee_tasks to authenticated;
grant update (status) on public.employee_tasks to authenticated;
grant select, insert on public.announcements to authenticated;

-- Do not allow clients to change role, department, identity or admin-managed data.
revoke insert, update, delete on public.profiles from anon, authenticated;
revoke delete on public.employee_tasks from anon, authenticated;
revoke update, delete on public.announcements from anon, authenticated;

drop policy if exists "Profiles visible to workspace" on public.profiles;
create policy "Profiles visible to workspace" on public.profiles
for select to authenticated
using (
  id = (select auth.uid())
  or (select public.is_workspace_admin())
  or (department is not null and department = (select public.my_workspace_department()))
);

drop policy if exists "Workspace members read department tasks" on public.employee_tasks;
create policy "Workspace members read department tasks" on public.employee_tasks
for select to authenticated
using (
  (select public.is_workspace_admin())
  or assigned_to = (select auth.uid())
  or (department is not null and department = (select public.my_workspace_department()))
);

drop policy if exists "Employees create own department tasks" on public.employee_tasks;
create policy "Employees create own department tasks" on public.employee_tasks
for insert to authenticated
with check (
  created_by = (select auth.uid())
  and (
    (select public.is_workspace_admin())
    or (
      (select public.my_workspace_role()) = 'employee'
      and department = (select public.my_workspace_department())
      and (assigned_to is null or exists (
        select 1 from public.profiles p
        where p.id = assigned_to and p.department = (select public.my_workspace_department())
      ))
    )
  )
);

drop policy if exists "Assignees update task status" on public.employee_tasks;
create policy "Assignees update task status" on public.employee_tasks
for update to authenticated
using (assigned_to = (select auth.uid()))
with check (assigned_to = (select auth.uid()));

drop policy if exists "Admins update task status" on public.employee_tasks;
create policy "Admins update task status" on public.employee_tasks
for update to authenticated
using ((select public.is_workspace_admin()))
with check ((select public.is_workspace_admin()));

drop policy if exists "Workspace users read announcements" on public.announcements;
create policy "Workspace users read announcements" on public.announcements
for select to authenticated
using (
  (select public.is_workspace_admin())
  or department is null
  or department = (select public.my_workspace_department())
);

drop policy if exists "Admins publish announcements" on public.announcements;
create policy "Admins publish announcements" on public.announcements
for insert to authenticated
with check (
  (select public.is_workspace_admin())
  and created_by = (select auth.uid())
);

-- Create auth users in Supabase Auth, then assign their profile role/department from the SQL Editor.
-- Example:
-- update public.profiles set role = 'admin', department = 'Network'
-- where id = (select id from auth.users where email = 'admin@example.com');
