-- 0063: la red de empresas que apoyan el deporte.
--
-- Rafael, 29/11/2026: que las empresas de ApoyaClub puedan encontrar a
-- otras empresas, y que eso sea una razón para estar. Las empresas que
-- patrocinan son clientes unas de otras (la gestoría, el seguro, la
-- imprenta…), así que cada una dice:
--   - si quiere salir en la red (`en_red`, apagado por defecto);
--   - qué ofrece a otros negocios (`red_ofrece`);
--   - y, si quiere, una ventaja para las empresas de la red
--     (`red_ventaja`), como en una asociación de comerciantes.
--
-- La red se ve en /red-de-empresas y en la ficha pública de cada
-- empresa. Para salir en ella la ficha tiene que ser pública (el
-- formulario enciende `open_to_sponsor` a la vez).

alter table public.companies
  add column if not exists en_red boolean not null default false,
  add column if not exists red_ofrece text,
  add column if not exists red_ventaja text;

alter table public.companies drop constraint if exists companies_red_ofrece_check;
alter table public.companies
  add constraint companies_red_ofrece_check
  check (red_ofrece is null or length(red_ofrece) <= 200);

alter table public.companies drop constraint if exists companies_red_ventaja_check;
alter table public.companies
  add constraint companies_red_ventaja_check
  check (red_ventaja is null or length(red_ventaja) <= 160);

comment on column public.companies.en_red is
  'La empresa quiere salir en la red de empresas que apoyan el deporte (/red-de-empresas). Apagado por defecto (migración 0063).';
comment on column public.companies.red_ofrece is
  'Lo que la empresa ofrece a otros negocios, para la red (migración 0063).';
comment on column public.companies.red_ventaja is
  'Ventaja opcional para las empresas de la red, por ejemplo un descuento (migración 0063).';

-- La ficha pública, tal cual quedó en 0055, con las tres columnas de
-- la red al final (una vista solo admite columnas nuevas al final).
create or replace view public.company_public_profiles as
select
  id,
  slug,
  name,
  sector,
  city,
  province,
  website,
  description,
  logo_url,
  objectives,
  case
    when budget_min is null and budget_max is null then null
    when coalesce(budget_max, budget_min) < 500 then 'hasta_500'
    when coalesce(budget_max, budget_min) < 2000 then 'de_500_a_2000'
    else 'mas_2000'
  end as budget_band,
  created_at,
  en_red,
  red_ofrece,
  red_ventaja
from public.companies
where open_to_sponsor
  and name is not null
  and length(trim(name)) > 0
  and not admin_suspended
  and not admin_test_mode;

grant select on public.company_public_profiles to anon, authenticated;
