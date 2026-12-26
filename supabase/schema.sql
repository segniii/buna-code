-- Buna Code cloud save
-- -------------------------------------------------------------------------
-- Stores NO personal data: no names, emails or accounts. Each learner gets a
-- random private save code in the app. This table keeps their progress under
-- a SHA-256 hash of that code, so even someone who could read the database
-- couldn't use its contents to open anyone's save.
--
-- Nobody can read or write the table directly (row level security is on and
-- there are no policies). The app can only call the three functions below,
-- which check the code's format and cap the size of what's saved.
--
-- Run this whole file once in Supabase: SQL Editor -> New query -> Run.
-- It's safe to run again; it only (re)creates what's missing or changed.
-- -------------------------------------------------------------------------

create table if not exists public.saves (
  code_hash  text primary key check (code_hash ~ '^[0-9a-f]{64}$'),
  data       jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now()
);

alter table public.saves enable row level security;
revoke all on table public.saves from public, anon, authenticated;

-- Save codes look like ABCD-EFGH-JKMN-PQRS-TUVW (about 99 bits of randomness).
create or replace function public.buna_code_hash(p_code text)
returns text
language plpgsql
immutable
set search_path = ''
as $$
begin
  if p_code is null or p_code !~ '^[A-Z0-9]{4}(-[A-Z0-9]{4}){4}$' then
    raise exception 'invalid save code' using errcode = '22023';
  end if;
  return encode(sha256(convert_to(p_code, 'UTF8')), 'hex');
end;
$$;

-- Returns the saved progress for a code, or null if there is none.
create or replace function public.load_progress(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  return (select s.data from public.saves s where s.code_hash = public.buna_code_hash(p_code));
end;
$$;

-- Creates or replaces the saved progress for a code. Returns the save time.
create or replace function public.save_progress(p_code text, p_data jsonb)
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_hash text := public.buna_code_hash(p_code);
  v_time timestamptz;
begin
  if p_data is null or jsonb_typeof(p_data) <> 'object' then
    raise exception 'progress must be an object' using errcode = '22023';
  end if;
  if octet_length(p_data::text) > 200000 then
    raise exception 'progress is too large to save' using errcode = '54000';
  end if;
  insert into public.saves as s (code_hash, data, updated_at)
  values (v_hash, p_data, now())
  on conflict (code_hash) do update set data = excluded.data, updated_at = now()
  returning s.updated_at into v_time;
  return v_time;
end;
$$;

-- Lets a learner erase their cloud copy. Returns true if something was deleted.
create or replace function public.delete_progress(p_code text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  delete from public.saves s where s.code_hash = public.buna_code_hash(p_code);
  get diagnostics v_count = row_count;
  return v_count > 0;
end;
$$;

revoke all on function public.buna_code_hash(text) from public, anon, authenticated;
revoke all on function public.load_progress(text) from public;
revoke all on function public.save_progress(text, jsonb) from public;
revoke all on function public.delete_progress(text) from public;
grant execute on function public.load_progress(text) to anon, authenticated;
grant execute on function public.save_progress(text, jsonb) to anon, authenticated;
grant execute on function public.delete_progress(text) to anon, authenticated;
