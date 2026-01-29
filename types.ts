
export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'Breakfast' | 'Lunch' | 'Snacks' | 'Drinks';
  description: string;
  image: string;
  isVegetarian: boolean;
  isAvailable: boolean;
  calories?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Order {
  id: string;
  token: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  fee: number;
  total: number;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Delivered';
  paymentStatus: 'Unpaid' | 'Paid';
  paymentMethod: 'Offline' | 'Online';
  timestamp: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
