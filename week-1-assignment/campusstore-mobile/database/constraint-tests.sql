-- A6 controlled constraint tests. Paste the whole file into the Supabase SQL Editor and run it once.
-- Each test runs inside its own sub-block, which is rolled back, so NO rows are left behind.
-- The final SELECT prints one PASS/FAIL row per test. Screenshot that result as A6 evidence.

drop table if exists pg_temp.constraint_test_results;
create temp table constraint_test_results (test text, outcome text, detail text);

do $$
declare
  v_category_id bigint;
  v_new_id bigint;
begin
  select id into v_category_id from public.category order by id limit 1;

  -- 1. A new product receives a generated ID (then rolled back)
  begin
    insert into public.products (category_id, name, image, quantity, price)
    values (v_category_id, 'Constraint Test Pencil', 'https://example.com/pencil.png', '1 pc', 5)
    returning id into v_new_id;
    insert into constraint_test_results values ('generated id', 'PASS', 'new id = ' || v_new_id);
    raise exception 'rollback test row';
  exception when raise_exception then null;
  end;

  -- 2. Negative price is rejected
  begin
    insert into public.products (category_id, name, image, quantity, price)
    values (v_category_id, 'Negative Price Pen', 'https://example.com/pen.png', '1 pc', -10);
    insert into constraint_test_results values ('negative price', 'FAIL', 'row was accepted');
  exception when check_violation then
    insert into constraint_test_results values ('negative price', 'PASS', sqlstate || ' ' || sqlerrm);
  end;

  -- 3. Invalid category reference is rejected
  begin
    insert into public.products (category_id, name, image, quantity, price)
    values (999999, 'Orphan Product', 'https://example.com/orphan.png', '1 pc', 10);
    insert into constraint_test_results values ('invalid category_id', 'FAIL', 'row was accepted');
  exception when foreign_key_violation then
    insert into constraint_test_results values ('invalid category_id', 'PASS', sqlstate || ' ' || sqlerrm);
  end;

  -- 4. Required product name cannot be null
  begin
    insert into public.products (category_id, name, image, quantity, price)
    values (v_category_id, null, 'https://example.com/x.png', '1 pc', 10);
    insert into constraint_test_results values ('null product name', 'FAIL', 'row was accepted');
  exception when not_null_violation then
    insert into constraint_test_results values ('null product name', 'PASS', sqlstate || ' ' || sqlerrm);
  end;

  -- 5. Required category image cannot be null
  begin
    insert into public.category (name, image) values ('Null Image Category', null);
    insert into constraint_test_results values ('null category image', 'FAIL', 'row was accepted');
  exception when not_null_violation then
    insert into constraint_test_results values ('null category image', 'PASS', sqlstate || ' ' || sqlerrm);
  end;

  -- 6. Duplicate category name is rejected
  begin
    insert into public.category (name, image)
    select name, image from public.category where id = v_category_id;
    insert into constraint_test_results values ('duplicate category name', 'FAIL', 'row was accepted');
  exception when unique_violation then
    insert into constraint_test_results values ('duplicate category name', 'PASS', sqlstate || ' ' || sqlerrm);
  end;

  -- 7. Deleting a category that still has products is blocked (ON DELETE RESTRICT)
  begin
    delete from public.category where id = v_category_id;
    raise exception 'rollback accidental delete';
  exception
    when foreign_key_violation then
      insert into constraint_test_results values ('delete referenced category', 'PASS', sqlstate || ' ' || sqlerrm);
    when raise_exception then
      insert into constraint_test_results values ('delete referenced category', 'FAIL', 'delete was allowed (rolled back)');
  end;
end $$;

-- Results, plus a check that the catalogue is untouched and RLS is still enabled.
select * from constraint_test_results;
select (select count(*) from public.category) as categories,
       (select count(*) from public.products) as products;
select relname as table_name, relrowsecurity as rls_enabled
from pg_class where oid in ('public.category'::regclass, 'public.products'::regclass);
