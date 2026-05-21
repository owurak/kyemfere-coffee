export const coffeeItems = [
  {
    id: "espresso",
    name: "Espresso",
    price: 22,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04"
  },
  {
    id: "latte",
    name: "Latte",
    price: 45,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    price: 42,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
  },
  {
    id: "americano",
    name: "Americano",
    price: 30,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213"
  },
  {
    id: "iced-coffee",
    name: "Iced Coffee",
    price: 50,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c"
  },
  {
    id: "hot-chocolate",
    name: "Hot Chocolate",
    price: 45,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f"
  }
];

export const breakfastItems = [
  {
    id: "full-english",
    name: "Full English Breakfast",
    price: 120,
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0"
  },
  {
    id: "pancakes",
    name: "Pancakes",
    price: 75,
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93"
  }
];

export const milkshakeItems = [
  {
    id: "choc-oreo-milkshake",
    name: "Chocolate Oreo Milkshake",
    price: 80,
    category: "milkshakes",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699"
  }
];

export const mealsItems = [
  {
    id: "fish-and-chips",
    name: "Traditional Fish & Chips",
    price: 130,
    category: "meals",
    image: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88"
  },
  {
    id: "chicken-panini",
    name: "Chicken Panini",
    price: 95,
    category: "meals",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
  },
  {
    id: "beef-burger",
    name: "Beef Burger",
    price: 115,
    category: "meals",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },
  {
    id: "bean-burger",
    name: "Bean Burger",
    price: 100,
    category: "meals",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360"
  }
];

export const treatsItems = [
  {
    id: "croissant",
    name: "Butter Croissant",
    price: 35,
    category: "treats",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a"
  },
  {
    id: "lemon-drizzle",
    name: "Lemon Drizzle Cake",
    price: 40,
    category: "treats",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35"
  }
];

export const allMenuItems = [
  ...coffeeItems,
  ...breakfastItems,
  ...milkshakeItems,
  ...mealsItems,
  ...treatsItems
];