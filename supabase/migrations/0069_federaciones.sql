-- 0069 · Códigos de federación (preparado el 27/12/2026, apagado hasta que una firme)
--
-- Lo acordado con las federaciones territoriales (ver el documento del
-- proyecto «precios-y-federaciones»):
--   - el club que se registra con el código de su federación tiene 2 meses
--     de prueba (o los 6 del programa piloto, si le tocan: el más largo) y
--     el plan anual más barato de por vida: en España y Portugal un 20 %
--     (199 € en vez de 249 €, Price STRIPE_PRICE_FEDERADO), en Brasil un
--     25 % (R$ 590 en vez de R$ 790, Price STRIPE_PRICE_FEDERADO_BRL);
--   - el código solo vale para clubes del mismo país que la federación;
--   - la federación recibe el 10 % de lo que pagan sus clubes (sin IVA; en
--     Brasil no hay), el
--     15 % a partir de 20 clubes de pago.
--
-- Aquí solo está la lista de federaciones y la prueba de 2 meses. Mientras
-- no haya ninguna fila con `activa = true`, el registro ni siquiera enseña
-- la casilla del código.
--
-- Para dar de alta una federación cuando firme (con su código y su nombre):
--
--   insert into public.federaciones (codigo, nombre, deporte, pais, activa)
--   values ('FBMCV', 'Federació d''Handbol de la Comunitat Valenciana', 'Balonmano', 'ES', true);
--
-- Para pararla: update public.federaciones set activa = false where codigo = 'FBMCV';

create table if not exists public.federaciones (
  codigo text primary key check (codigo ~ '^[A-Z0-9]{3,12}$'),
  nombre text not null,
  deporte text,
  pais text not null default 'ES' check (pais in ('ES', 'PT', 'BR')),
  activa boolean not null default false,
  porcentaje_base numeric(5, 2) not null default 10,
  porcentaje_alto numeric(5, 2) not null default 15,
  clubes_para_el_alto integer not null default 20,
  creada_en timestamptz not null default now()
);

comment on table public.federaciones is
  'Federaciones con código para sus clubes (migración 0069). Solo la lee el servidor con la clave de servicio.';

-- Nadie la lee desde el navegador: solo el servidor (clave de servicio).
alter table public.federaciones enable row level security;
revoke all on table public.federaciones from anon, authenticated;
grant all on table public.federaciones to service_role;

-- La prueba gratis: 6 meses del piloto, 2 meses con código de federación
-- o 30 días. El código lo pone el servidor en `app_metadata.federacion`
-- al registrar, solo si la federación está activa.
create or replace function public.iniciar_prueba_gratuita()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  es_piloto boolean := false;
  con_federacion boolean := false;
begin
  -- Solo si nadie ha dicho lo contrario: si la fila llega ya con estado
  -- (por ejemplo desde el webhook de Stripe o desde los datos de
  -- prueba), se respeta tal cual.
  if new.subscription_status is null then
    select coalesce(u.raw_app_meta_data ->> 'piloto', '') = 'true',
           coalesce(u.raw_app_meta_data ->> 'federacion', '') <> ''
      into es_piloto, con_federacion
      from auth.users u
     where u.id = new.id;

    new.subscription_status := 'trialing';
    new.trial_ends_at := coalesce(
      new.trial_ends_at,
      now() + case
        when coalesce(es_piloto, false) then interval '6 months'
        when coalesce(con_federacion, false) then interval '2 months'
        else interval '30 days'
      end
    );
    new.current_period_end := coalesce(new.current_period_end, new.trial_ends_at);
  end if;

  return new;
end;
$$;

comment on function public.iniciar_prueba_gratuita() is
  'Arranca la prueba gratis al crear la ficha de un club: 30 días, 2 meses con código de federación o 6 meses si viene del programa piloto (migraciones 0018, 0057 y 0069).';
