-- 0068 · Las plazas de los 6 meses gratis solo las ocupan cuentas de verdad
--
-- Rafael, 26/12/2026: en Brasil, tres registros de prueba sin confirmar el
-- correo («Roma fc» dos veces y «Manchester sítio») ocupaban 3 de las 20
-- plazas. `plazas_piloto_ocupadas` contaba todas las cuentas marcadas como
-- piloto, hubieran confirmado o no.
--
-- Ahora cuenta las que han confirmado el correo y, para no quitarle la
-- plaza a quien se acaba de registrar y aún no ha abierto el correo, las
-- de las últimas 48 horas. Pasado ese tiempo sin confirmar, la plaza
-- vuelve a quedar libre.
--
-- Solo cambia la versión por país (la de la migración 0058), que es la
-- que usan la web, el registro y el panel de administración.

create or replace function public.plazas_piloto_ocupadas(p_pais text)
returns integer
language sql
stable
security definer
set search_path = public, auth
as $$
  select count(*)::integer
    from auth.users
   where raw_app_meta_data ->> 'piloto' = 'true'
     and (email_confirmed_at is not null or created_at > now() - interval '48 hours')
     and case
           when raw_app_meta_data ->> 'pais' in ('ES', 'PT', 'BR') then raw_app_meta_data ->> 'pais'
           else 'ES'
         end = p_pais;
$$;

comment on function public.plazas_piloto_ocupadas(text) is
  'Cuántas plazas de los 6 meses gratis están ocupadas en un país (ES, PT o BR): cuentas piloto con el correo confirmado o registradas en las últimas 48 horas. Migraciones 0058 y 0068. Solo para el servidor.';

revoke all on function public.plazas_piloto_ocupadas(text) from public, anon, authenticated;
grant execute on function public.plazas_piloto_ocupadas(text) to service_role;
