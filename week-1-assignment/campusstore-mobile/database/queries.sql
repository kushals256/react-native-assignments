-- A7 query exercises. Run individually in the Supabase SQL Editor.
-- All categories and products
select * from public.category order by name;
select * from public.products order by name;

-- Products for one selected category (resolve the ID by name)
select p.* from public.products p join public.category c on c.id = p.category_id
where c.name = 'Stationery' order by p.name;

-- Case-insensitive partial-name search
select * from public.products where name ilike '%notebook%';

-- Under ₹100; then ascending price
select * from public.products where price < 100 order by price asc;
select * from public.products order by price asc;

-- Join products with category names
select p.id, p.name, c.name as category, p.price, p.quantity
from public.products p join public.category c on c.id = p.category_id order by c.name, p.name;

-- Include empty categories in the count
select c.id, c.name, count(p.id) as product_count
from public.category c left join public.products p on p.category_id = c.id
group by c.id, c.name order by c.name;

-- Targeted image update exercise. Review the matching row first, then execute UPDATE.
select id, name, image from public.products where name = 'A5 Spiral Notebook';
update public.products set image = 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=900'
where name = 'A5 Spiral Notebook' and category_id = (select id from public.category where name = 'Stationery');
select id, name, image from public.products where name = 'A5 Spiral Notebook';
