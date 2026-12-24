<<<<<<< HEAD
﻿export interface User {
=======
export interface User {
>>>>>>> origin/main
  id: number;
  name: string;
  email: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: { productId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
<<<<<<< HEAD
  | { type: 'CLEAR_CART' };
=======
  | { type: 'CLEAR_CART' };
>>>>>>> origin/main
