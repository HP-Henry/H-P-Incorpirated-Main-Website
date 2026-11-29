create extension if not exists pgcrypto;

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 username text not null,
 role text not null default 'member' check(role in ('member','employee','admin')),
 department text,
 rank integer not null default 1 check(rank between 1 and 10),
 barcode text,
 created_at timestamptz not null default now()
);
alter table public.profiles add column if not exists rank integer not null default 1;
alter table public.profiles add column if not exists barcode text;

create table if not exists public.employee_tasks (
 id uuid primary key default gen_random_uuid(), title text not null check(char_length(title) between 1 and 140),
 description text not null default '', status text not null default 'open' check(status in ('open','in_progress','done')),
 priority text not null default 'normal' check(priority in ('normal','high','urgent')), department text,
 assigned_to uuid references public.profiles(id) on delete set null, created_by uuid not null references public.profiles(id),
 due_date date, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
alter table public.employee_tasks add column if not exists priority text not null default 'normal';
alter table public.employee_tasks add column if not exists due_date date;
create table if not exists public.announcements (
 id uuid primary key default gen_random_uuid(), title text not null, body text not null, department text,
 created_by uuid not null references public.profiles(id), created_at timestamptz not null default now()
);
create table if not exists public.work_teams (
 id uuid primary key default gen_random_uuid(), name text not null check(char_length(name) between 1 and 80),
 description text not null default '', department text, created_by uuid not null references public.profiles(id), created_at timestamptz not null default now()
);
create table if not exists public.team_members (
 team_id uuid not null references public.work_teams(id) on delete cascade,
 profile_id uuid not null references public.profiles(id) on delete cascade,
 joined_at timestamptz not null default now(), primary key(team_id,profile_id)
);
create table if not exists public.work_messages (
 id uuid primary key default gen_random_uuid(), sender_id uuid not null references public.profiles(id) on delete cascade,
 body text not null check(char_length(body) between 1 and 4000), scope text not null check(scope in ('everyone','department','team','direct')),
 department text, team_id uuid references public.work_teams(id) on delete cascade,
 recipient_id uuid references public.profiles(id) on delete cascade, created_at timestamptz not null default now(),
 check((scope='team' and team_id is not null) or (scope<>'team' and team_id is null)),
 check((scope='direct' and recipient_id is not null) or (scope<>'direct' and recipient_id is null))
);
create table if not exists public.code_projects (
 id uuid primary key default gen_random_uuid(), name text not null check(char_length(name) between 1 and 100),
 language text not null default 'JavaScript', code text not null default '', department text,
 owner_id uuid not null references public.profiles(id), updated_at timestamptz not null default now()
);
create table if not exists public.workspace_files (
 id uuid primary key default gen_random_uuid(), storage_path text not null unique, file_name text not null,
 mime_type text not null default 'application/octet-stream', size_bytes bigint not null check(size_bytes between 0 and 20971520),
 uploaded_by uuid not null references public.profiles(id), scope text not null check(scope in ('everyone','department','team')),
 department text, team_id uuid references public.work_teams(id) on delete cascade, created_at timestamptz not null default now()
);
create table if not exists public.job_openings (
 id uuid primary key default gen_random_uuid(), title text not null check(char_length(title) between 1 and 140),
 description text not null, active boolean not null default true, created_by uuid not null references public.profiles(id), created_at timestamptz not null default now()
);
create table if not exists public.job_applications (
 id uuid primary key default gen_random_uuid(), job_id uuid not null references public.job_openings(id) on delete cascade,
 applicant_id uuid not null references public.profiles(id) on delete cascade, cover_note text not null default '',
 status text not null default 'submitted' check(status in ('submitted','reviewing','accepted','declined')),
 created_at timestamptz not null default now(), unique(job_id,applicant_id)
);

create index if not exists profiles_department_idx on public.profiles(department);
create index if not exists tasks_department_idx on public.employee_tasks(department);
create index if not exists messages_created_idx on public.work_messages(created_at desc);
create index if not exists applications_created_idx on public.job_applications(created_at desc);

create or replace function public.my_workspace_role() returns text language sql stable security definer set search_path='' as $$ select role from public.profiles where id=(select auth.uid()) $$;
create or replace function public.my_workspace_department() returns text language sql stable security definer set search_path='' as $$ select department from public.profiles where id=(select auth.uid()) $$;
create or replace function public.is_workspace_admin() returns boolean language sql stable security definer set search_path='' as $$ select coalesce(public.my_workspace_role()='admin',false) $$;
create or replace function public.is_workspace_employee() returns boolean language sql stable security definer set search_path='' as $$ select coalesce(public.my_workspace_role() in ('employee','admin'),false) $$;

create or replace function public.create_profile_for_new_user() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.profiles(id,username,role) values(new.id,coalesce(nullif(new.raw_user_meta_data->>'username',''),split_part(coalesce(new.email,'new-user'),'@',1)),'member') on conflict(id) do nothing;
 return new;
end;$$;
drop trigger if exists create_profile_after_signup on auth.users;
create trigger create_profile_after_signup after insert on auth.users for each row execute procedure public.create_profile_for_new_user();

create or replace function public.create_workspace_team(p_name text,p_description text default '') returns uuid language plpgsql security definer set search_path='' as $$
declare new_id uuid;
begin
 if not public.is_workspace_employee() then raise exception 'Employee access required'; end if;
 insert into public.work_teams(name,description,department,created_by) values(trim(p_name),coalesce(p_description,''),public.my_workspace_department(),auth.uid()) returning id into new_id;
 insert into public.team_members(team_id,profile_id) values(new_id,auth.uid());
 return new_id;
end;$$;

create or replace function public.admin_update_member(p_profile_id uuid,p_rank integer default null,p_barcode text default null,p_department text default null,p_role text default null) returns void language plpgsql security definer set search_path='' as $$
begin
 if not public.is_workspace_admin() then raise exception 'Administrator access required'; end if;
 if p_rank is not null and p_rank not between 1 and 10 then raise exception 'Rank must be between 1 and 10'; end if;
 if p_role is not null and p_role not in ('member','employee','admin') then raise exception 'Invalid role'; end if;
 update public.profiles set rank=coalesce(p_rank,rank),barcode=coalesce(p_barcode,barcode),department=coalesce(p_department,department),role=coalesce(p_role,role) where id=p_profile_id;
 if not found then raise exception 'Profile not found'; end if;
end;$$;
create or replace function public.admin_remove_profile(p_profile_id uuid) returns void language plpgsql security definer set search_path='' as $$
begin
 if not public.is_workspace_admin() then raise exception 'Administrator access required'; end if;
 if p_profile_id=auth.uid() then raise exception 'Cannot remove your own profile'; end if;
 delete from public.profiles where id=p_profile_id and role<>'admin';
end;$$;
create or replace function public.review_job_application(p_application_id uuid,p_status text) returns void language plpgsql security definer set search_path='' as $$
begin
 if not public.is_workspace_admin() then raise exception 'Administrator access required'; end if;
 if p_status not in ('reviewing','accepted','declined') then raise exception 'Invalid application status'; end if;
 update public.job_applications set status=p_status where id=p_application_id;
end;$$;

alter table public.profiles enable row level security;
alter table public.employee_tasks enable row level security;
alter table public.announcements enable row level security;
alter table public.work_teams enable row level security;
alter table public.team_members enable row level security;
alter table public.work_messages enable row level security;
alter table public.code_projects enable row level security;
alter table public.workspace_files enable row level security;
alter table public.job_openings enable row level security;
alter table public.job_applications enable row level security;

grant usage on schema public to authenticated;
grant select on public.profiles,public.employee_tasks,public.announcements,public.work_teams,public.team_members,public.work_messages,public.code_projects,public.workspace_files,public.job_openings,public.job_applications to authenticated;
grant insert on public.employee_tasks,public.announcements,public.work_messages,public.code_projects,public.workspace_files,public.job_applications,public.job_openings to authenticated;
grant update(status) on public.employee_tasks to authenticated;
grant update(name,language,code) on public.code_projects to authenticated;
revoke insert,update,delete on public.profiles from anon,authenticated;
revoke delete on public.employee_tasks,public.announcements,public.work_messages,public.workspace_files,public.job_applications,public.job_openings,public.work_teams,public.team_members from anon,authenticated;
revoke update,delete on public.announcements,public.work_messages,public.workspace_files,public.job_applications,public.job_openings from anon,authenticated;

-- Personal users can read and update only their own profile's non-privileged fields through no direct table grants.
create policy "Profile owner or workspace colleague reads profile" on public.profiles for select to authenticated using(id=(select auth.uid()) or (select public.is_workspace_employee()));
create policy "Employee task read" on public.employee_tasks for select to authenticated using((select public.is_workspace_employee()) and ((select public.is_workspace_admin()) or assigned_to=(select auth.uid()) or department=(select public.my_workspace_department())));
create policy "Employee task create" on public.employee_tasks for insert to authenticated with check((select public.is_workspace_employee()) and created_by=(select auth.uid()) and department=(select public.my_workspace_department()));
create policy "Assigned employee updates status" on public.employee_tasks for update to authenticated using((select public.is_workspace_employee()) and (assigned_to=(select auth.uid()) or (select public.is_workspace_admin()))) with check((select public.is_workspace_employee()) and (assigned_to=(select auth.uid()) or (select public.is_workspace_admin())));
create policy "Announcement read" on public.announcements for select to authenticated using((select public.is_workspace_employee()) and (department is null or department=(select public.my_workspace_department())));
create policy "Admin announcement insert" on public.announcements for insert to authenticated with check((select public.is_workspace_admin()) and created_by=(select auth.uid()));
create policy "Teams visible to employees" on public.work_teams for select to authenticated using((select public.is_workspace_employee()));
create policy "Employees create teams" on public.work_teams for insert to authenticated with check((select public.is_workspace_employee()) and created_by=(select auth.uid()) and department=(select public.my_workspace_department()));
create policy "Membership visible to employees" on public.team_members for select to authenticated using((select public.is_workspace_employee()));
create policy "Teams membership via RPC only" on public.team_members for insert to authenticated with check(false);
create policy "Messages visible to intended employees" on public.work_messages for select to authenticated using((select public.is_workspace_employee()) and (scope='everyone' or (scope='department' and department=(select public.my_workspace_department())) or (scope='direct' and (sender_id=(select auth.uid()) or recipient_id=(select auth.uid()))) or (scope='team' and exists(select 1 from public.team_members tm where tm.team_id=work_messages.team_id and tm.profile_id=(select auth.uid())))));
create policy "Employee message send" on public.work_messages for insert to authenticated with check((select public.is_workspace_employee()) and sender_id=(select auth.uid()) and ((scope='everyone' and (select public.is_workspace_admin())) or (scope='department' and department=(select public.my_workspace_department())) or (scope='direct' and recipient_id is not null) or (scope='team' and exists(select 1 from public.team_members tm where tm.team_id=work_messages.team_id and tm.profile_id=(select auth.uid())))));
create policy "Projects visible to team" on public.code_projects for select to authenticated using((select public.is_workspace_employee()) and department=(select public.my_workspace_department()));
create policy "Employee creates own department projects" on public.code_projects for insert to authenticated with check((select public.is_workspace_employee()) and owner_id=(select auth.uid()) and department=(select public.my_workspace_department()));
create policy "Project owner edits" on public.code_projects for update to authenticated using(owner_id=(select auth.uid()) and (select public.is_workspace_employee())) with check(owner_id=(select auth.uid()) and (select public.is_workspace_employee()));
create policy "File metadata visible by audience" on public.workspace_files for select to authenticated using((select public.is_workspace_employee()) and (scope='everyone' or (scope='department' and department=(select public.my_workspace_department())) or (scope='team' and exists(select 1 from public.team_members tm where tm.team_id=workspace_files.team_id and tm.profile_id=(select auth.uid())))));
create policy "Employees share files" on public.workspace_files for insert to authenticated with check((select public.is_workspace_employee()) and uploaded_by=(select auth.uid()) and ((scope='everyone' and (select public.is_workspace_admin())) or (scope='department' and department=(select public.my_workspace_department())) or (scope='team' and exists(select 1 from public.team_members tm where tm.team_id=workspace_files.team_id and tm.profile_id=(select auth.uid())))));
create policy "Open jobs visible to all accounts" on public.job_openings for select to authenticated using(active or (select public.is_workspace_admin()));
create policy "Admin posts jobs" on public.job_openings for insert to authenticated with check((select public.is_workspace_admin()) and created_by=(select auth.uid()));
create policy "Applicants view own or admin views all" on public.job_applications for select to authenticated using(applicant_id=(select auth.uid()) or (select public.is_workspace_admin()));
create policy "Personal accounts apply" on public.job_applications for insert to authenticated with check(applicant_id=(select auth.uid()) and (select public.my_workspace_role())='member' and exists(select 1 from public.job_openings j where j.id=job_id and j.active));

-- Private Storage bucket. RLS limits file objects to current employees; metadata further scopes downloads in the app.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('workspace-files','workspace-files',false,20971520,null) on conflict(id) do update set public=false,file_size_limit=20971520;
create policy "Employees upload workspace files" on storage.objects for insert to authenticated with check(bucket_id='workspace-files' and (select public.is_workspace_employee()) and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "Employee can read shared workspace files" on storage.objects for select to authenticated using(bucket_id='workspace-files' and (select public.is_workspace_employee()) and exists(select 1 from public.workspace_files f where f.storage_path=name and (f.scope='everyone' or (f.scope='department' and f.department=(select public.my_workspace_department())) or (f.scope='team' and exists(select 1 from public.team_members tm where tm.team_id=f.team_id and tm.profile_id=(select auth.uid()))))));

-- Optional: enable Realtime for messages from Supabase dashboard (Database > Publications > supabase_realtime).
-- Set an initial admin using the Supabase SQL Editor after creating that Auth user:
-- update public.profiles set role='admin',department='Network' where id=(select id from auth.users where email='admin@example.com');
