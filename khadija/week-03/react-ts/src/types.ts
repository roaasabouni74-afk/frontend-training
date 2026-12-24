import type React from 'react';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'quantity'> }
  | { type: 'REMOVE_ITEM'; payload: { id: number } }
  | { type: 'UPDATE_QTY'; payload: { id: number; quantity: number } }
  | { type: 'CLEAR_CART' };

export interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}
