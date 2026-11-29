-- 0062: permiso del club para enseñar su escudo en la portada de
-- ApoyaClub («clubes que ya usan ApoyaClub»).
--
-- Rafael, 29/11/2026: no se puede enseñar el escudo de un club sin su
-- permiso, así que se pide:
--   - al registrarse, con una casilla opcional (viene desmarcada);
--   - y en el panel, en «Identidad», donde se puede dar o quitar cuando
--     se quiera.
--
-- Al registrarse todavía no existe la fila del club (se crea en el
-- primer paso del panel), así que el permiso se guarda en el
-- `app_metadata` del usuario y este disparador lo copia a la fila del
-- club cuando se crea. Cada vez que se da, queda además apuntado con su
-- fecha en `consent_records` (tipo 'club_logo_showcase').

alter table public.clubs
  add column if not exists escudo_en_portada boolean not null default false;

comment on column public.clubs.escudo_en_portada is
  'El club autoriza a ApoyaClub a mostrar su escudo y su nombre en la web como club que usa la plataforma. Por defecto, no.';

create or replace function public.escudo_en_portada_al_crear_club()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if exists (
    select 1
    from auth.users u
    where u.id = new.id
      and coalesce((u.raw_app_meta_data ->> 'escudo_en_portada')::boolean, false)
  ) then
    new.escudo_en_portada := true;
  end if;
  return new;
end;
$$;

drop trigger if exists escudo_en_portada_al_crear_club on public.clubs;
create trigger escudo_en_portada_al_crear_club
  before insert on public.clubs
  for each row
  execute function public.escudo_en_portada_al_crear_club();
