-- 0067: los favoritos de una empresa con cuenta se pueden guardar
-- (encontrado por Claude el 22/12/2026, probando como empresa).
--
-- La 0046 hizo opcional la lista (`list_id`) para que guardar fuera un
-- clic, pero la regla de seguridad para añadir favoritos seguía siendo
-- la de la 0005: «la lista tiene que existir y ser tuya». Sin lista, esa
-- comprobación nunca se cumple y la base de datos rechazaba todos los
-- guardados: el corazón se encendía y se volvía a apagar.
--
-- Ahora: el favorito tiene que ser de la propia empresa y, si lleva
-- lista, la lista también tiene que ser suya.
--
-- Cómo aplicarla: Supabase → SQL Editor → New query, pegar y Run.
-- Se puede repetir sin romper nada.

drop policy if exists "company_favorites_insert_own" on public.company_favorites;
create policy "company_favorites_insert_own"
  on public.company_favorites for insert
  with check (
    auth.uid() = company_id
    and (
      list_id is null
      or exists (
        select 1 from public.company_favorite_lists l
        where l.id = list_id and l.company_id = auth.uid()
      )
    )
  );
