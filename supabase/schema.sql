-- Tether (3AM Iron Club) — Supabase Postgres Schema
-- Paste this entire file into your Supabase Dashboard -> SQL Editor -> Run.
-- Safe for Supabase Free tier. Zero service_role key required in client code.
--
-- Auth setup checklist (Dashboard -> Authentication -> Providers -> Email):
--   1. Turn OFF "Confirm email" (free tier, no custom SMTP).
--   2. Keep password length >= 6 (or stronger).
--   3. Storage bucket "pod-snaps" is created below as PRIVATE.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- 1. TABLES
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 1 and 40),
  gym_level text not null default 'never' check (gym_level in ('never', 'few-times', 'consistent')),
  quit_reason text not null default 'unsure' check (quit_reason in ('unsure', 'awkward', 'no-time')),
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.pods (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 40),
  invite_code text unique not null,
  timezone text not null default 'Asia/Kolkata',
  created_by uuid references auth.users(id) on delete set null,
  week_start_date date not null default current_date,
  week2_challenge_id text not null default 'new-machine',
  week2_accepted boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.pod_members (
  pod_id uuid not null references public.pods(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  primary key (pod_id, user_id),
  unique (user_id) -- One pod per user in v1.
);

create table if not exists public.check_ins (
  id uuid primary key default gen_random_uuid(),
  pod_id uuid not null references public.pods(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  pod_date date not null,
  kind text not null check (kind in ('workout', 'mercy', 'rescued')),
  plan_day int not null default 1 check (plan_day between 1 and 7),
  mood text,
  sets_done int not null default 0 check (sets_done >= 0),
  sets_total int not null default 0 check (sets_total >= 0),
  easier_swaps int not null default 0 check (easier_swaps >= 0),
  exercises_done jsonb not null default '[]'::jsonb,
  mercy_option_id text,
  mercy_label text,
  snap_path text, -- Private storage path inside pod-snaps/{pod_id}/{user_id}/{file}.jpg
  rescued_by uuid references auth.users(id) on delete set null,
  completed_at timestamptz not null default now(),
  unique (pod_id, user_id, pod_date)
);

create table if not exists public.baton_requests (
  id uuid primary key default gen_random_uuid(),
  pod_id uuid not null references public.pods(id) on delete cascade,
  pod_date date not null,
  week_key text not null, -- ISO year-week in pod timezone, e.g. 2026-W52
  from_user_id uuid not null references auth.users(id) on delete cascade,
  to_user_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in ('exhausted', 'exams', 'busy')),
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  completed_at timestamptz,
  check (from_user_id <> to_user_id)
);

create table if not exists public.reactions (
  id uuid primary key default gen_random_uuid(),
  check_in_id uuid not null references public.check_ins(id) on delete cascade,
  pod_id uuid not null references public.pods(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  emoji text not null check (emoji in ('fire', 'clap', 'iron', 'flex')),
  created_at timestamptz not null default now(),
  unique (check_in_id, user_id, emoji)
);

create table if not exists public.pod_nudges (
  id uuid primary key default gen_random_uuid(),
  pod_id uuid not null references public.pods(id) on delete cascade,
  pod_date date not null,
  from_user_id uuid not null references auth.users(id) on delete cascade,
  to_user_id uuid not null references auth.users(id) on delete cascade,
  preset text not null check (preset in ('got_this', 'waiting', 'proud', 'easy_day')),
  created_at timestamptz not null default now(),
  check (from_user_id <> to_user_id),
  unique (pod_id, from_user_id, to_user_id, pod_date) -- Max 1 nudge per friend per day.
);

create table if not exists public.coach_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_date date not null default current_date,
  question_count int not null default 0 check (question_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, usage_date)
);

create index if not exists idx_check_ins_pod_date on public.check_ins (pod_id, pod_date);
create index if not exists idx_baton_pod_week on public.baton_requests (pod_id, from_user_id, week_key);
create index if not exists idx_baton_to_user on public.baton_requests (to_user_id, status);
create index if not exists idx_reactions_check_in on public.reactions (check_in_id);

-- ---------------------------------------------------------------------------
-- 2. HELPER FUNCTIONS (NO RECURSIVE RLS)
-- ---------------------------------------------------------------------------

create or replace function public.is_pod_member(target_pod_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.pod_members pm
    where pm.pod_id = target_pod_id
      and pm.user_id = auth.uid()
  );
$$;

create or replace function public.shares_pod_with(other_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.pod_members me
    join public.pod_members them on them.pod_id = me.pod_id
    where me.user_id = auth.uid()
      and them.user_id = other_user_id
  );
$$;

create or replace function public.pod_today(target_pod_id uuid)
returns date
language sql
stable
security definer
set search_path = public
as $$
  select (now() at time zone coalesce(p.timezone, 'Asia/Kolkata'))::date
  from public.pods p
  where p.id = target_pod_id;
$$;

create or replace function public.generate_invite_code()
returns text
language plpgsql
volatile
as $$
declare
  chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code text;
  i int;
begin
  loop
    code := 'IRON-';
    for i in 1..4 loop
      code := code || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    end loop;
    exit when not exists (select 1 from public.pods where invite_code = code);
  end loop;
  return code;
end;
$$;

-- ---------------------------------------------------------------------------
-- 3. TRIGGERS (PROFILE AUTO-CREATE, MAX 3 MEMBERS, REACTION POD CHECK)
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  fallback_name text;
begin
  fallback_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
    nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
    'Lifter'
  );
  insert into public.profiles (id, display_name)
  values (new.id, left(fallback_name, 40))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.enforce_pod_max_three()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  member_count int;
begin
  -- Serialize concurrent joins to the same pod so a 4th user cannot slip in.
  perform pg_advisory_xact_lock(hashtext(new.pod_id::text));
  select count(*) into member_count from public.pod_members where pod_id = new.pod_id;
  if member_count >= 3 then
    raise exception 'Pod is full (max 3 members).' using errcode = '23514';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_enforce_pod_max_three on public.pod_members;
create trigger trg_enforce_pod_max_three
  before insert on public.pod_members
  for each row execute function public.enforce_pod_max_three();

create or replace function public.sync_reaction_pod_id()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  actual_pod uuid;
begin
  select c.pod_id into actual_pod from public.check_ins c where c.id = new.check_in_id;
  if actual_pod is null then
    raise exception 'Check-in not found.';
  end if;
  new.pod_id := actual_pod;
  return new;
end;
$$;

drop trigger if exists trg_sync_reaction_pod_id on public.reactions;
create trigger trg_sync_reaction_pod_id
  before insert on public.reactions
  for each row execute function public.sync_reaction_pod_id();

create or replace function public.set_profile_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_profile_updated_at();

-- ---------------------------------------------------------------------------
-- 4. ROW LEVEL SECURITY (RLS) ON EVERY TABLE
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.pods enable row level security;
alter table public.pod_members enable row level security;
alter table public.check_ins enable row level security;
alter table public.baton_requests enable row level security;
alter table public.reactions enable row level security;
alter table public.pod_nudges enable row level security;
alter table public.coach_usage enable row level security;

drop policy if exists coach_usage_select_own on public.coach_usage;
create policy coach_usage_select_own on public.coach_usage
  for select using (user_id = auth.uid());

drop policy if exists pod_nudges_select_member on public.pod_nudges;
create policy pod_nudges_select_member on public.pod_nudges
  for select using (public.is_pod_member(pod_id));

-- profiles
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select using (id = auth.uid() or public.shares_pod_with(id));

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- pods (creation/joining goes through SECURITY DEFINER RPCs)
drop policy if exists pods_select_member on public.pods;
create policy pods_select_member on public.pods
  for select using (public.is_pod_member(id));

-- pod_members
drop policy if exists pod_members_select_member on public.pod_members;
create policy pod_members_select_member on public.pod_members
  for select using (public.is_pod_member(pod_id));

drop policy if exists pod_members_delete_self on public.pod_members;
create policy pod_members_delete_self on public.pod_members
  for delete using (user_id = auth.uid());

-- check_ins
drop policy if exists check_ins_select_member on public.check_ins;
create policy check_ins_select_member on public.check_ins
  for select using (public.is_pod_member(pod_id));

drop policy if exists check_ins_insert_self on public.check_ins;
create policy check_ins_insert_self on public.check_ins
  for insert with check (
    user_id = auth.uid()
    and public.is_pod_member(pod_id)
    and kind in ('workout', 'mercy')
  );

drop policy if exists check_ins_update_self on public.check_ins;
create policy check_ins_update_self on public.check_ins
  for update using (user_id = auth.uid() and public.is_pod_member(pod_id))
  with check (user_id = auth.uid() and public.is_pod_member(pod_id) and kind in ('workout', 'mercy'));

drop policy if exists check_ins_delete_self on public.check_ins;
create policy check_ins_delete_self on public.check_ins
  for delete using (user_id = auth.uid());

-- baton_requests (all state transitions go through RPCs below)
drop policy if exists baton_select_member on public.baton_requests;
create policy baton_select_member on public.baton_requests
  for select using (public.is_pod_member(pod_id));

-- reactions
drop policy if exists reactions_select_member on public.reactions;
create policy reactions_select_member on public.reactions
  for select using (public.is_pod_member(pod_id));

drop policy if exists reactions_insert_self on public.reactions;
create policy reactions_insert_self on public.reactions
  for insert with check (
    user_id = auth.uid()
    and public.is_pod_member(pod_id)
  );

drop policy if exists reactions_delete_self on public.reactions;
create policy reactions_delete_self on public.reactions
  for delete using (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- 5. RPCs (ALL BUSINESS RULES ENFORCED SERVER-SIDE)
-- ---------------------------------------------------------------------------

create or replace function public.create_pod(p_name text, p_timezone text default 'Asia/Kolkata')
returns public.pods
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_tz text := coalesce(nullif(trim(p_timezone), ''), 'Asia/Kolkata');
  v_clean_name text := trim(coalesce(p_name, ''));
  v_pod public.pods;
begin
  if v_uid is null then
    raise exception 'Please sign in first.';
  end if;
  if char_length(v_clean_name) < 2 or char_length(v_clean_name) > 40 then
    raise exception 'Pod name must be between 2 and 40 characters.';
  end if;
  if exists (select 1 from public.pod_members where user_id = v_uid) then
    raise exception 'You already belong to a pod.';
  end if;

  -- Fallback safely if client passes an unrecognized timezone string.
  if not exists (select 1 from pg_timezone_names where name = v_tz) then
    v_tz := 'Asia/Kolkata';
  end if;

  insert into public.pods (name, invite_code, timezone, created_by, week_start_date)
  values (
    v_clean_name,
    public.generate_invite_code(),
    v_tz,
    v_uid,
    (now() at time zone v_tz)::date
  )
  returning * into v_pod;

  insert into public.pod_members (pod_id, user_id, role)
  values (v_pod.id, v_uid, 'owner');

  return v_pod;
end;
$$;

create or replace function public.get_invite_preview(p_code text)
returns table (
  pod_id uuid,
  name text,
  member_count int,
  is_full boolean
)
language sql
stable
security definer
set search_path = public
as $$
  select
    p.id as pod_id,
    p.name,
    (select count(*)::int from public.pod_members pm where pm.pod_id = p.id) as member_count,
    (select count(*) >= 3 from public.pod_members pm where pm.pod_id = p.id) as is_full
  from public.pods p
  where upper(p.invite_code) = upper(trim(coalesce(p_code, '')))
  limit 1;
$$;

create or replace function public.join_pod_by_code(p_code text)
returns public.pods
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_pod public.pods;
  v_existing_pod uuid;
begin
  if v_uid is null then
    raise exception 'Please sign in first.';
  end if;

  select * into v_pod
  from public.pods
  where upper(invite_code) = upper(trim(coalesce(p_code, '')))
  limit 1;

  if v_pod.id is null then
    raise exception 'Invite code not found. Check the code and try again.';
  end if;

  select pod_id into v_existing_pod from public.pod_members where user_id = v_uid limit 1;
  if v_existing_pod is not null then
    if v_existing_pod = v_pod.id then
      return v_pod;
    end if;
    raise exception 'You are already in another pod (1 pod per user).';
  end if;

  -- Trigger trg_enforce_pod_max_three serializes and rejects a 4th member.
  insert into public.pod_members (pod_id, user_id, role)
  values (v_pod.id, v_uid, 'member');

  return v_pod;
end;
$$;

create or replace function public.log_check_in(
  p_pod_id uuid,
  p_kind text,
  p_plan_day int default 1,
  p_mood text default 'proud',
  p_sets_done int default 0,
  p_sets_total int default 0,
  p_easier_swaps int default 0,
  p_mercy_option_id text default null,
  p_mercy_label text default null,
  p_snap_path text default null,
  p_exercises_done jsonb default '[]'::jsonb
)
returns public.check_ins
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date;
  v_row public.check_ins;
begin
  if v_uid is null or not public.is_pod_member(p_pod_id) then
    raise exception 'Not a member of this pod.';
  end if;
  if p_kind not in ('workout', 'mercy') then
    raise exception 'Invalid check-in type.';
  end if;
  if p_snap_path is not null and left(p_snap_path, length(p_pod_id::text || '/' || v_uid::text || '/')) <> (p_pod_id::text || '/' || v_uid::text || '/') then
    raise exception 'Invalid snap path.';
  end if;

  v_today := public.pod_today(p_pod_id);

  insert into public.check_ins (
    pod_id, user_id, pod_date, kind, plan_day, mood,
    sets_done, sets_total, easier_swaps, mercy_option_id, mercy_label, snap_path, exercises_done, completed_at
  )
  values (
    p_pod_id, v_uid, v_today, p_kind, greatest(1, least(7, coalesce(p_plan_day, 1))), p_mood,
    greatest(0, coalesce(p_sets_done, 0)), greatest(0, coalesce(p_sets_total, 0)),
    greatest(0, coalesce(p_easier_swaps, 0)), p_mercy_option_id, p_mercy_label, p_snap_path,
    coalesce(p_exercises_done, '[]'::jsonb), now()
  )
  on conflict (pod_id, user_id, pod_date) do update set
    kind = excluded.kind,
    plan_day = excluded.plan_day,
    mood = excluded.mood,
    sets_done = excluded.sets_done,
    sets_total = excluded.sets_total,
    easier_swaps = excluded.easier_swaps,
    mercy_option_id = excluded.mercy_option_id,
    mercy_label = excluded.mercy_label,
    snap_path = coalesce(excluded.snap_path, public.check_ins.snap_path),
    exercises_done = excluded.exercises_done,
    completed_at = now()
  returning * into v_row;

  return v_row;
end;
$$;

create or replace function public.clear_my_snap(p_check_in_id uuid)
returns public.check_ins
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.check_ins;
begin
  update public.check_ins
  set snap_path = null
  where id = p_check_in_id
    and user_id = auth.uid()
  returning * into v_row;

  if v_row.id is null then
    raise exception 'Check-in not found or not owned by you.';
  end if;
  return v_row;
end;
$$;

create or replace function public.create_baton_request(
  p_pod_id uuid,
  p_to_user_id uuid,
  p_reason text
)
returns public.baton_requests
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date;
  v_week_key text;
  v_used_tokens int;
  v_last_rescuer uuid;
  v_req public.baton_requests;
begin
  if v_uid is null or not public.is_pod_member(p_pod_id) then
    raise exception 'Not a member of this pod.';
  end if;
  if p_to_user_id = v_uid then
    raise exception 'Choose one of your pod friends to pass the baton.';
  end if;
  if not exists (select 1 from public.pod_members where pod_id = p_pod_id and user_id = p_to_user_id) then
    raise exception 'Recipient is not in your pod.';
  end if;
  if p_reason not in ('exhausted', 'exams', 'busy') then
    raise exception 'Invalid rescue reason.';
  end if;

  -- Lock per requester to prevent concurrent bypass of token limit or rotation rule.
  perform pg_advisory_xact_lock(hashtext(p_pod_id::text || ':' || v_uid::text));

  v_today := public.pod_today(p_pod_id);
  v_week_key := to_char(v_today, 'IYYY-"W"IW');

  select count(*) into v_used_tokens
  from public.baton_requests
  where pod_id = p_pod_id
    and from_user_id = v_uid
    and week_key = v_week_key
    and status in ('accepted', 'completed');

  if v_used_tokens >= 2 then
    raise exception 'Both weekly rescue tokens have already been used.';
  end if;

  select to_user_id into v_last_rescuer
  from public.baton_requests
  where pod_id = p_pod_id
    and from_user_id = v_uid
    and status in ('accepted', 'completed')
  order by coalesce(responded_at, created_at) desc
  limit 1;

  if v_last_rescuer is not null and v_last_rescuer = p_to_user_id then
    raise exception 'The same friend cannot rescue twice in a row. Pick your other pod mate.';
  end if;

  if exists (
    select 1 from public.baton_requests
    where pod_id = p_pod_id
      and from_user_id = v_uid
      and pod_date = v_today
      and status in ('pending', 'accepted')
  ) then
    raise exception 'You already have an active baton request today.';
  end if;

  insert into public.baton_requests (
    pod_id, pod_date, week_key, from_user_id, to_user_id, reason, status
  )
  values (
    p_pod_id, v_today, v_week_key, v_uid, p_to_user_id, p_reason, 'pending'
  )
  returning * into v_req;

  return v_req;
end;
$$;

create or replace function public.respond_baton_request(
  p_request_id uuid,
  p_accept boolean
)
returns public.baton_requests
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_req public.baton_requests;
  v_used_tokens int;
  v_last_rescuer uuid;
begin
  select * into v_req from public.baton_requests where id = p_request_id for update;
  if v_req.id is null then
    raise exception 'Baton request not found.';
  end if;
  if v_req.to_user_id <> v_uid then
    raise exception 'Only the invited friend can respond to this request.';
  end if;
  if v_req.status <> 'pending' then
    raise exception 'This request has already been handled.';
  end if;

  if not p_accept then
    update public.baton_requests
    set status = 'declined', responded_at = now()
    where id = v_req.id
    returning * into v_req;
    return v_req; -- Token is NOT used when declined.
  end if;

  -- Serialize acceptance per requester so two simultaneous accepts cannot exceed 2 tokens.
  perform pg_advisory_xact_lock(hashtext(v_req.pod_id::text || ':' || v_req.from_user_id::text));

  select count(*) into v_used_tokens
  from public.baton_requests
  where pod_id = v_req.pod_id
    and from_user_id = v_req.from_user_id
    and week_key = v_req.week_key
    and status in ('accepted', 'completed');

  if v_used_tokens >= 2 then
    raise exception 'Requester has already used both weekly rescue tokens.';
  end if;

  select to_user_id into v_last_rescuer
  from public.baton_requests
  where pod_id = v_req.pod_id
    and from_user_id = v_req.from_user_id
    and status in ('accepted', 'completed')
  order by coalesce(responded_at, created_at) desc
  limit 1;

  if v_last_rescuer is not null and v_last_rescuer = v_uid then
    raise exception 'Rotation rule: the same friend cannot rescue twice in a row.';
  end if;

  -- Token is consumed HERE on accept; ring does NOT move until complete_baton_bonus_set().
  update public.baton_requests
  set status = 'accepted', responded_at = now()
  where id = v_req.id
  returning * into v_req;

  return v_req;
end;
$$;

create or replace function public.complete_baton_bonus_set(p_request_id uuid)
returns public.check_ins
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_req public.baton_requests;
  v_ci public.check_ins;
  v_day int;
begin
  select * into v_req from public.baton_requests where id = p_request_id for update;
  if v_req.id is null then
    raise exception 'Baton request not found.';
  end if;
  if v_req.to_user_id <> v_uid then
    raise exception 'Only the rescuing friend can complete the bonus set.';
  end if;
  if v_req.status <> 'accepted' then
    raise exception 'Accept the request first before logging the bonus set.';
  end if;

  update public.baton_requests
  set status = 'completed', completed_at = now()
  where id = v_req.id;

  select greatest(1, least(7, (v_req.pod_date - p.week_start_date) + 1)) into v_day
  from public.pods p where p.id = v_req.pod_id;

  insert into public.check_ins (
    pod_id, user_id, pod_date, kind, plan_day, mood, rescued_by, completed_at
  )
  values (
    v_req.pod_id, v_req.from_user_id, v_req.pod_date, 'rescued', coalesce(v_day, 1), 'brave', v_uid, now()
  )
  on conflict (pod_id, user_id, pod_date) do update set
    kind = 'rescued',
    rescued_by = v_uid,
    completed_at = now()
  returning * into v_ci;

  return v_ci;
end;
$$;

create or replace function public.send_pod_nudge(
  p_pod_id uuid,
  p_to_user_id uuid,
  p_preset text
)
returns public.pod_nudges
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date;
  v_row public.pod_nudges;
begin
  if v_uid is null or not public.is_pod_member(p_pod_id) then
    raise exception 'Not a member of this pod.';
  end if;
  if p_to_user_id = v_uid then
    raise exception 'Pick one of your pod friends to cheer.';
  end if;
  if not exists (select 1 from public.pod_members where pod_id = p_pod_id and user_id = p_to_user_id) then
    raise exception 'Friend is not in your pod.';
  end if;
  if p_preset not in ('got_this', 'waiting', 'proud', 'easy_day') then
    raise exception 'Invalid cheer preset.';
  end if;

  v_today := public.pod_today(p_pod_id);

  insert into public.pod_nudges (pod_id, pod_date, from_user_id, to_user_id, preset)
  values (p_pod_id, v_today, v_uid, p_to_user_id, p_preset)
  returning * into v_row;

  return v_row;
exception when unique_violation then
  raise exception 'You already cheered this friend today.';
end;
$$;

create or replace function public.consume_coach_quota()
returns table (
  allowed boolean,
  used int,
  remaining int,
  daily_limit int
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date := current_date;
  v_count int;
  v_limit int := 10;
begin
  if v_uid is null then
    raise exception 'Please sign in first.';
  end if;

  insert into public.coach_usage (user_id, usage_date, question_count)
  values (v_uid, v_today, 0)
  on conflict (user_id, usage_date) do nothing;

  update public.coach_usage
  set question_count = question_count + 1,
      updated_at = now()
  where user_id = v_uid
    and usage_date = v_today
    and question_count < v_limit
  returning question_count into v_count;

  if v_count is null then
    select question_count into v_count
    from public.coach_usage
    where user_id = v_uid and usage_date = v_today;
    return query select false, coalesce(v_count, v_limit), 0, v_limit;
    return;
  end if;

  return query select true, v_count, greatest(0, v_limit - v_count), v_limit;
end;
$$;

create or replace function public.accept_week2_challenge(p_pod_id uuid, p_challenge_id text)
returns public.pods
language plpgsql
security definer
set search_path = public
as $$
declare
  v_pod public.pods;
begin
  if not public.is_pod_member(p_pod_id) then
    raise exception 'Not a member of this pod.';
  end if;

  update public.pods
  set week2_challenge_id = p_challenge_id, week2_accepted = true
  where id = p_pod_id
  returning * into v_pod;

  return v_pod;
end;
$$;

create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'Not signed in.';
  end if;
  -- Storage objects should be removed by client before calling this RPC.
  delete from auth.users where id = v_uid;
end;
$$;

-- ---------------------------------------------------------------------------
-- 6. PRIVATE STORAGE BUCKET & RLS (pod-snaps)
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pod-snaps', 'pod-snaps', false, 524288, array['image/jpeg', 'image/webp', 'image/png'])
on conflict (id) do update set
  public = false,
  file_size_limit = 524288,
  allowed_mime_types = array['image/jpeg', 'image/webp', 'image/png'];

drop policy if exists pod_snaps_select on storage.objects;
create policy pod_snaps_select on storage.objects
  for select using (
    bucket_id = 'pod-snaps'
    and (storage.foldername(name))[1] ~ '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
    and public.is_pod_member(((storage.foldername(name))[1])::uuid)
  );

drop policy if exists pod_snaps_insert on storage.objects;
create policy pod_snaps_insert on storage.objects
  for insert with check (
    bucket_id = 'pod-snaps'
    and (storage.foldername(name))[1] ~ '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
    and public.is_pod_member(((storage.foldername(name))[1])::uuid)
    and (storage.foldername(name))[2] = auth.uid()::text
  );

drop policy if exists pod_snaps_delete on storage.objects;
create policy pod_snaps_delete on storage.objects
  for delete using (
    bucket_id = 'pod-snaps'
    and (storage.foldername(name))[2] = auth.uid()::text
  );

-- ---------------------------------------------------------------------------
-- 7. REALTIME PUBLICATION
-- ---------------------------------------------------------------------------

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'pod_members'
  ) then
    alter publication supabase_realtime add table public.pod_members;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'check_ins'
  ) then
    alter publication supabase_realtime add table public.check_ins;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'baton_requests'
  ) then
    alter publication supabase_realtime add table public.baton_requests;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'reactions'
  ) then
    alter publication supabase_realtime add table public.reactions;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'pods'
  ) then
    alter publication supabase_realtime add table public.pods;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'pod_nudges'
  ) then
    alter publication supabase_realtime add table public.pod_nudges;
  end if;
end $$;

-- Explicit least-privilege table grants (required on newer Supabase projects;
-- RLS policies above still strictly filter every single row).
grant usage on schema public to anon, authenticated;
revoke all on table
  public.profiles,
  public.pods,
  public.pod_members,
  public.check_ins,
  public.baton_requests,
  public.reactions
from anon, authenticated;

grant select, update on table public.profiles to authenticated;
grant select on table public.pods to authenticated;
grant select, delete on table public.pod_members to authenticated;
grant select, insert, update, delete on table public.check_ins to authenticated;
grant select on table public.baton_requests to authenticated;
grant select, insert, delete on table public.reactions to authenticated;
grant select on table public.pod_nudges to authenticated;
grant select on table public.coach_usage to authenticated;

-- Explicit execute grants for authenticated & preview anon lookup only
revoke all on all functions in schema public from public;
grant execute on function public.send_pod_nudge(uuid, uuid, text) to authenticated;
grant execute on function public.consume_coach_quota() to authenticated;
grant execute on function public.get_invite_preview(text) to anon, authenticated;
grant execute on function public.is_pod_member(uuid) to authenticated;
grant execute on function public.shares_pod_with(uuid) to authenticated;
grant execute on function public.pod_today(uuid) to authenticated;
grant execute on function public.create_pod(text, text) to authenticated;
grant execute on function public.join_pod_by_code(text) to authenticated;
grant execute on function public.log_check_in(uuid, text, int, text, int, int, int, text, text, text, jsonb) to authenticated;
grant execute on function public.clear_my_snap(uuid) to authenticated;
grant execute on function public.create_baton_request(uuid, uuid, text) to authenticated;
grant execute on function public.respond_baton_request(uuid, boolean) to authenticated;
grant execute on function public.complete_baton_bonus_set(uuid) to authenticated;
grant execute on function public.accept_week2_challenge(uuid, text) to authenticated;
grant execute on function public.delete_my_account() to authenticated;
