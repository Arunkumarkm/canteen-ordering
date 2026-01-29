
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Masala Dosa',
    price: 65,
    category: 'Breakfast',
    description: 'Crispy rice crepe filled with spicy potato mash, served with chutney and sambar.',
    image: './Images/masala_dosa.jpg',
    isVegetarian: true,
    isAvailable: true,
    calories: 320
  },
  {
    id: '2',
    name: 'Chicken Fried Rice',
    price: 120,
    category: 'Lunch',
    description: 'Freshly grilled chicken breast with lettuce, tomato, and mayo on whole-wheat bread.',
    image: './Images/chicken rice.jpg',
    isVegetarian: false,
    isAvailable: true,
    calories: 450
  },
  {
    id: '3',
    name: 'Veg Noodles',
    price: 90,
    category: 'Lunch',
    description: 'Stir-fried noodles with crisp seasonal vegetables and soy-ginger sauce.',
    image: './Images/veg_noodles.jpg',
    isVegetarian: true,
    isAvailable: true,
    calories: 380
  },
  {
    id: '4',
    name: 'Paneer Butter Masala',
    price: 150,
    category: 'Lunch',
    description: 'Rich tomato-cream gravy with paneer cubes, served with 2 Rotis or Rice.',
    image: './Images/paneer_butter.jpg',
    isVegetarian: true,
    isAvailable: true,
    calories: 620
  },
  {
    id: '5',
    name: 'Mixed Ice Cream',
    price: 80,
    category: 'Drinks',
    description: 'Creamy blended coffee topped with a scoop of vanilla bean ice cream.',
    image: './Images/ice_cream.jpg',
    isVegetarian: true,
    isAvailable: true,
    calories: 280
  },
  {
    id: '6',
    name: 'Samosa (2 Pieces)',
    price: 30,
    category: 'Snacks',
    description: 'Traditional deep-fried pastry with spiced potato and peas filling.',
    image: 'Images/samosa.jpg',
    isVegetarian: true,
    isAvailable: true,
    calories: 240
  },
  {
    id: '7',
    name: 'Fresh Watermelon Juice',
    price: 50,
    category: 'Drinks',
    description: '100% pure chilled watermelon juice with no added sugar.',
    image: './Images/Watermelon-Juice.png',
    isVegetarian: true,
    isAvailable: true,
    calories: 90
  },
  {
    id: '8',
    name: 'French Fries',
    price: 70,
    category: 'Snacks',
    description: 'Golden crispy potato fries served with tangy tomato ketchup.',
    image: './Images/french_fries.jpg',
    isVegetarian: true,
    isAvailable: true,
    calories: 310
  }
];

export const APP_THEME = {
  primary: 'orange-500',
  primaryDark: 'orange-600',
  secondary: 'emerald-500',
  accent: 'indigo-500'
};
