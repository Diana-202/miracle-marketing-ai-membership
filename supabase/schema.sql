create table if not exists public.admin_users (user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  phone text not null check (char_length(phone) between 7 and 25),
  email text not null check (char_length(email) between 3 and 254),
  privacy_consent boolean not null check (privacy_consent = true),
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
alter table public.applications enable row level security;
create policy "admin can read own role" on public.admin_users for select to authenticated using (user_id = auth.uid());
create policy "admins can read applications" on public.applications for select to authenticated using (exists (select 1 from public.admin_users where user_id = auth.uid()));
grant usage on schema public to anon, authenticated;
revoke all on public.applications from anon;
grant select on public.applications to authenticated;
grant select on public.admin_users to authenticated;
-- Create an Auth user, then register the UUID as an admin.
-- insert into public.admin_users (user_id) values ('ADMIN_USER_UUID');

