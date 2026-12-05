-- 0064: cuántas veces busca cada club negocios cerca en Google.
--
-- Rafael, 3/12/2026: que el club pueda sacar una lista de negocios de
-- su zona (cafeterías, talleres, ópticas…) para hacer el primer
-- contacto, sin tocar a los patrocinadores de otros clubes. La lista sale
-- de Google Places en el momento y NO se guarda aquí: las condiciones de
-- Google para Europa no dejan guardar sus datos (solo el identificador y
-- la ubicación unos días). Lo que el club decida apuntar va a su libreta
-- de «A quién escribir» (`club_prospects`, origen «barrio»).
--
-- Aquí solo se apunta cada búsqueda (un tipo de negocio = una fila) para
-- poner un tope al mes por club: cada búsqueda la paga ApoyaClub a
-- Google, con 1.000 gratis al mes para toda la plataforma.

create table if not exists public.club_company_searches (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs (id) on delete cascade,
  tipo text not null check (length(tipo) <= 40),
  created_at timestamptz not null default now()
);

comment on table public.club_company_searches is
  'Cada búsqueda de negocios cercanos en Google que hace un club, para el tope mensual (migración 0064). No guarda resultados.';

create index if not exists club_company_searches_club_fecha_idx
  on public.club_company_searches (club_id, created_at desc);

alter table public.club_company_searches enable row level security;

drop policy if exists "club_company_searches_select_propio" on public.club_company_searches;
create policy "club_company_searches_select_propio" on public.club_company_searches
  for select using (auth.uid() = club_id);

drop policy if exists "club_company_searches_insert_propio" on public.club_company_searches;
create policy "club_company_searches_insert_propio" on public.club_company_searches
  for insert with check (auth.uid() = club_id);

grant select, insert on public.club_company_searches to authenticated;
grant all on public.club_company_searches to service_role;
revoke all on public.club_company_searches from anon;
