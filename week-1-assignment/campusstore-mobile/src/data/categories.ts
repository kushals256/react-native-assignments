export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400',
  },
  {
    id: 'snacks',
    name: 'Snacks & Munchies',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
  },
  {
    id: 'bottles',
    name: 'Bottles & Mugs',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: 'room',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400',
  },
  {
    // Real category with no stock right now (restocked after exams) -> shows the FlatList empty state
    id: 'books',
    name: 'Used Books & Notes',
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400',
  },
];
