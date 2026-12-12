-- 0066: clubes federados en la captación (Rafael, 12/12/2026).
--
-- «Me importa saber cuántos clubes están federados, por cuál federación,
-- y luego puedo buscar una forma de contactar por teléfono o correo.»
--
-- Los clubes de balonmano se importan del listado público de clubes de
-- cada federación territorial (la web de resultados de la RFEBM). Solo
-- lo que se ve en esa web: nombre, web, presidente, pabellón, ciudad y
-- equipos inscritos. Ni teléfono ni correo de allí.

alter table public.admin_club_leads
  add column if not exists federation text check (length(federation) <= 120),
  add column if not exists federation_club_id text,
  add column if not exists teams_count integer check (teams_count >= 0),
  add column if not exists source text not null default 'google'
    check (source in ('google', 'federacion', 'manual'));

create unique index if not exists admin_club_leads_federado_idx
  on public.admin_club_leads (federation_club_id)
  where federation_club_id is not null;

create index if not exists admin_club_leads_federacion_idx on public.admin_club_leads (federation);
