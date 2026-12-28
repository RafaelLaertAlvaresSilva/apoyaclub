-- ---------------------------------------------------------------------
-- El país de cada empresa (Rafael, 28-12-2026): en «Empresas que
-- ayudan» cada web ve solo las empresas de su país (/es → España,
-- /pt → Portugal, /br → Brasil), como el buscador de clubes con los
-- clubes (migración 0060).
--
-- Cómo, igual que con los clubes:
--   1) `companies.country` (ES, PT o BR; España por defecto).
--   2) Un trigger lo copia de la cuenta de la empresa en cada alta y
--      cada cambio de la ficha: la empresa no puede ponerse otro país
--      escribiendo en su fila. Desde ahora el país se elige al
--      registrarse y se guarda en `app_metadata.pais`.
--      Las empresas que se registraron antes no lo tienen: se toma el
--      idioma de la web en la que se registraron (/pt → Portugal,
--      /br → Brasil, el resto → España).
--   3) La vista pública de ofertas lleva el país de la empresa, con una
--      columna más al final (como quedó en 0055).
--
-- Es seguro volver a ejecutarla.
-- ---------------------------------------------------------------------

alter table public.companies
  add column if not exists country text not null default 'ES';

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'companies_country_valido'
  ) then
    alter table public.companies
      add constraint companies_country_valido check (country in ('ES', 'PT', 'BR'));
  end if;
end $$;

comment on column public.companies.country is
  'País de la empresa (ES, PT o BR). Lo pone el trigger companies_ab_pais_de_la_cuenta a partir de la cuenta. Decide en qué país sale en «Empresas que ayudan» y la moneda de sus ofertas (migración 0070).';

create index if not exists companies_country_idx on public.companies (country);

-- 2) El trigger. SECURITY DEFINER para poder leer auth.users; solo lee
--    la cuenta de la propia empresa (misma id que su fila).
create or replace function public.copiar_pais_de_la_cuenta_empresa()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_pais text;
  v_idioma text;
begin
  select u.raw_app_meta_data ->> 'pais', u.raw_user_meta_data ->> 'idioma'
    into v_pais, v_idioma
    from auth.users u
   where u.id = new.id;

  new.country := case
    when v_pais in ('ES', 'PT', 'BR') then v_pais
    when v_idioma = 'br' then 'BR'
    when v_idioma = 'pt' then 'PT'
    else 'ES'
  end;
  return new;
end;
$$;

comment on function public.copiar_pais_de_la_cuenta_empresa() is
  'Copia en companies.country el país de la cuenta de la empresa (o, si no tiene, el del idioma en que se registró) en cada alta o cambio (migración 0070).';

revoke all on function public.copiar_pais_de_la_cuenta_empresa() from public, anon, authenticated;

drop trigger if exists companies_ab_pais_de_la_cuenta on public.companies;
create trigger companies_ab_pais_de_la_cuenta
  before insert or update on public.companies
  for each row execute function public.copiar_pais_de_la_cuenta_empresa();

-- Las empresas que ya existen: el trigger pone el país en cada fila.
update public.companies set country = country;

-- 3) La vista pública de ofertas, con el país de la empresa al final.
create or replace view public.company_offers_public as
select
  o.id,
  o.company_id,
  o.title,
  o.description,
  o.offer_type,
  o.category,
  o.value,
  o.wants,
  -- La de la oferta si la tiene; si no, la de la empresa.
  coalesce(o.province, c.province) as province,
  o.created_at,
  c.slug as company_slug,
  c.name as company_name,
  c.sector as company_sector,
  c.city as company_city,
  c.logo_url as company_logo_url,
  c.country as company_country
from public.company_offers o
join public.companies c on c.id = o.company_id
where o.archived_at is null
  and o.status = 'available'
  and c.name is not null
  and length(trim(c.name)) > 0
  and not c.admin_suspended
  and not c.admin_test_mode;

grant select on public.company_offers_public to anon, authenticated;
