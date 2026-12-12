-- 0065: captación de clubes desde el admin (Rafael, 12/12/2026).
--
-- «Quiero que en la página de administración pueda tener un listado de
-- todos los clubes deportivos de todos los deportes, con su teléfono,
-- correo y redes sociales, para poder contactarlos y tener un control
-- del contacto, más o menos igual que en la plataforma.»
--
-- Es la libreta de ApoyaClub para buscar clubes, igual que
-- `club_prospects` es la del club para buscar empresas. Los clubes salen
-- de buscar en Google por deporte, provincia y ciudad; Rafael apunta los
-- que le interesan. El correo y las redes salen de la web del propio
-- club, no de Google.
--
-- Solo la toca el servidor con la clave de servicio (el admin): sin
-- políticas para usuarios.

create table if not exists public.admin_club_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 1 and 160),
  sport text check (length(sport) <= 60),
  city text check (length(city) <= 100),
  province text check (length(province) <= 100),
  country text not null default 'ES' check (country in ('ES', 'PT', 'BR')),
  address text check (length(address) <= 300),
  phone text check (length(phone) <= 60),
  email text check (length(email) <= 200),
  website text check (length(website) <= 500),
  instagram text check (length(instagram) <= 300),
  facebook text check (length(facebook) <= 300),
  contact_name text check (length(contact_name) <= 120),
  google_place_id text unique,
  status text not null default 'pendiente'
    check (status in ('pendiente', 'contactado', 'interesado', 'acuerdo', 'descartado')),
  notes text check (length(notes) <= 2000),
  next_action_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.admin_club_leads is
  'Clubes a los que ApoyaClub quiere ofrecer la plataforma, con su estado de contacto (migración 0065). Solo admin.';

create index if not exists admin_club_leads_provincia_idx on public.admin_club_leads (province, city);
create index if not exists admin_club_leads_estado_idx on public.admin_club_leads (status, next_action_on);

create or replace function public.admin_club_leads_tocar_fecha()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists admin_club_leads_updated_at on public.admin_club_leads;
create trigger admin_club_leads_updated_at
  before update on public.admin_club_leads
  for each row execute function public.admin_club_leads_tocar_fecha();

-- Cada búsqueda en Google desde el admin, para saber cuántas van este
-- mes (1.000 gratis al mes para toda la plataforma, clubes incluidos).
create table if not exists public.admin_club_searches (
  id uuid primary key default gen_random_uuid(),
  query text not null check (length(query) <= 200),
  created_at timestamptz not null default now()
);

create index if not exists admin_club_searches_fecha_idx on public.admin_club_searches (created_at desc);

alter table public.admin_club_leads enable row level security;
alter table public.admin_club_searches enable row level security;

revoke all on public.admin_club_leads from anon, authenticated;
revoke all on public.admin_club_searches from anon, authenticated;
grant all on public.admin_club_leads to service_role;
grant all on public.admin_club_searches to service_role;
