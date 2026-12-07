export type Product = {
  id: string;
  categoryId: string; // must match a Category.id in categories.ts
  name: string;
  price: number; // in rupees — the ₹ symbol is added in the UI
  quantity: string; // pack size shown to the student
  image: string;
};

export const products: Product[] = [
  // Stationery
  {
    id: 'p1',
    categoryId: 'stationery',
    name: 'A5 Spiral Notebook (Ruled, 160 pages)',
    price: 180,
    quantity: 'Pack of 3',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400',
  },
  {
    id: 'p2',
    categoryId: 'stationery',
    name: 'Smooth Gel Pens – Blue & Black',
    price: 60,
    quantity: 'Pack of 5',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400',
  },
  {
    id: 'p3',
    categoryId: 'stationery',
    name: 'Lecture Notes Journal with Fountain Pen',
    price: 349,
    quantity: '1 set',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400',
  },
  {
    id: 'p4',
    categoryId: 'stationery',
    name: 'Exam Clipboard with Checklist Pad',
    price: 120,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400',
  },

  // Snacks & Munchies
  {
    id: 'p5',
    categoryId: 'snacks',
    name: 'Classic Salted Potato Chips',
    price: 20,
    quantity: '52 g',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400',
  },
  {
    id: 'p6',
    categoryId: 'snacks',
    name: 'Chocolate Bar Variety Box',
    price: 299,
    quantity: 'Box of 12',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400',
  },
  {
    id: 'p7',
    categoryId: 'snacks',
    name: 'Masala Instant Noodles',
    price: 56,
    quantity: 'Pack of 4',
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400',
  },
  {
    id: 'p8',
    categoryId: 'snacks',
    name: 'Choco-Chip Cookies',
    price: 40,
    quantity: '150 g',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
  },

  // Study Gear
  {
    id: 'p9',
    categoryId: 'study-gear',
    name: 'Over-Ear Study Headphones',
    price: 1499,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: 'p10',
    categoryId: 'study-gear',
    name: 'Wireless Mouse',
    price: 499,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
  {
    id: 'p11',
    categoryId: 'study-gear',
    name: 'Laptop Backpack (20 L)',
    price: 1199,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },
  {
    id: 'p12',
    categoryId: 'study-gear',
    name: 'Printing Desk Calculator',
    price: 1295,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?w=400',
  },

  // Bottles & Mugs
  {
    id: 'p13',
    categoryId: 'bottles',
    name: 'Insulated Steel Bottle',
    price: 699,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: 'p14',
    categoryId: 'bottles',
    name: 'Packaged Drinking Water',
    price: 20,
    quantity: '1 L',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400',
  },
  {
    id: 'p15',
    categoryId: 'bottles',
    name: 'Ceramic Coffee Mug',
    price: 199,
    quantity: '350 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
  },

  // Room Essentials
  {
    id: 'p16',
    categoryId: 'room',
    name: 'Adjustable LED Desk Lamp',
    price: 899,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
  {
    id: 'p17',
    categoryId: 'room',
    name: 'Soft Fibre Pillow',
    price: 349,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400',
  },
  {
    id: 'p18',
    categoryId: 'room',
    name: 'Wooden Study Stool',
    price: 1099,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=400',
  },
];
