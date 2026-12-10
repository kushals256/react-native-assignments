-- CampusStore campus essentials. Re-running does not duplicate rows.
insert into public.category (name, image) values
  ('Stationery', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800'),
  ('Snacks & Munchies', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=800'),
  ('Study Gear', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800'),
  ('Bottles & Mugs', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800'),
  ('Used Books & Notes', 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800')
on conflict (name) do update set image = excluded.image;

insert into public.products (category_id, name, image, quantity, price)
select c.id, seed.name, seed.image, seed.quantity, seed.price
from (values
  ('Stationery', 'A5 Spiral Notebook', 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800', 'Pack of 3', 180.00),
  ('Stationery', 'Smooth Gel Pens', 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=800', 'Pack of 5', 60.00),
  ('Stationery', 'Lecture Notes Journal', 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800', '1 set', 349.00),
  ('Snacks & Munchies', 'Classic Salted Potato Chips', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800', '52 g', 20.00),
  ('Snacks & Munchies', 'Chocolate Bar Variety Box', 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800', 'Box of 12', 299.00),
  ('Snacks & Munchies', 'Masala Instant Noodles', 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800', 'Pack of 4', 56.00),
  ('Study Gear', 'Over-Ear Study Headphones', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', '1 pc', 1499.00),
  ('Study Gear', 'Wireless Mouse', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800', '1 pc', 499.00),
  ('Study Gear', 'Laptop Stand', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800', '1 pc', 699.00),
  ('Bottles & Mugs', 'Campus Steel Bottle', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800', '750 ml', 399.00),
  ('Bottles & Mugs', 'Ceramic Study Mug', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800', '350 ml', 249.00),
  ('Bottles & Mugs', 'Insulated Travel Flask', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800', '500 ml', 599.00),
  ('Room Essentials', 'Desk Organizer', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800', '1 pc', 299.00),
  ('Room Essentials', 'Clip-On Reading Lamp', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800', '1 pc', 549.00),
  ('Room Essentials', 'Laundry Bag', 'https://images.unsplash.com/photo-1520038410233-7141be7e6f97?w=800', '1 pc', 199.00)
) as seed(category_name, name, image, quantity, price)
join public.category c on c.name = seed.category_name
on conflict (category_id, name) do update set
  image = excluded.image, quantity = excluded.quantity, price = excluded.price;
-- Stationery has 3 items (odd count); Used Books & Notes is an empty category.
