export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  unit: string;
  expiryDate: string;
  emoji: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type AppView = 'browse' | 'ai';
