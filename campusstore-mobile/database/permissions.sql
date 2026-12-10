-- Read-only public catalogue access. Review current grants/policies before applying.
revoke all on table public.category, public.products from anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;

alter table public.category enable row level security;
alter table public.products enable row level security;

drop policy if exists "Public can read categories" on public.category;
create policy "Public can read categories" on public.category
  for select to anon, authenticated using (true);
drop policy if exists "Public can read products" on public.products;
create policy "Public can read products" on public.products
  for select to anon, authenticated using (true);

-- Verify effective table grants and RLS policies.
select grantee, table_name, privilege_type from information_schema.role_table_grants
where table_schema = 'public' and table_name in ('category', 'products')
  and grantee in ('anon', 'authenticated') order by table_name, grantee, privilege_type;
select schemaname, tablename, policyname, roles, cmd, qual
from pg_policies where schemaname = 'public' and tablename in ('category', 'products');
