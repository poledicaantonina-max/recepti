-- Nalepi u Supabase: SQL Editor → New query → Run.
-- Jedan red po kodu za povezivanje; tabela je zaključana, pristup samo kroz dve funkcije.
create table if not exists public.plans (
  code text primary key check (length(code) >= 16),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.plans enable row level security;

create or replace function public.get_plan(p_code text)
returns jsonb language sql security definer set search_path = public as $$
  select data from public.plans where code = p_code
$$;

create or replace function public.save_plan(p_code text, p_data jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_code is null or length(p_code) < 16 then raise exception 'neispravan kod'; end if;
  insert into public.plans (code, data, updated_at) values (p_code, p_data, now())
  on conflict (code) do update set data = excluded.data, updated_at = now();
end $$;

revoke all on function public.get_plan(text) from public;
revoke all on function public.save_plan(text, jsonb) from public;
grant execute on function public.get_plan(text) to anon;
grant execute on function public.save_plan(text, jsonb) to anon;
