import { calculateFinalPrice, type Product, type User } from './objects.js';
import { getStatusMessage, type Status } from './unions.js';

// الدوال الأساسية من المهمة السابقة
export const addNumbers = (a: number, b: number): number => a + b;
export const greetUser = (name: string): string => `مرحباً، ${name}`;
export const isEven = (n: number): boolean => n % 2 === 0;
export const firstItem = <T>(items: readonly T[]): T | undefined => items[0];
export const sumArray = (values: readonly number[]): number =>
  values.reduce((acc, item) => acc + item, 0);
export const capitalize = (text: string): string =>
  text.length === 0 ? '' : text.charAt(0).toUpperCase() + text.slice(1);
export const getUserDisplay = (user: User): string => user.name.trim();
export const getProductPrice = (product: Product): number => calculateFinalPrice(product);
export const describeStatus = (status: Status): string => getStatusMessage(status);
export const clampScore = (score: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, score));

// 1) معاملات اختيارية وافتراضية (Optional & Default Parameters)
export const formatGreeting = (name: string, title?: string): string => {
  return title ? `مرحباً ${title} ${name}` : `مرحباً ${name}`;
};

export const calculateTotal = (
  price: number,
  quantity: number = 1,
  taxRate: number = 0.15,
): number => {
  const subtotal = price * quantity;
  return subtotal + subtotal * taxRate;
};

// 2) معاملات Rest Parameters
export const mergeTags = (...tags: string[]): string[] => {
  return tags.map((tag) => tag.trim()).filter((tag) => tag.length > 0);
};

export const averageScores = (...scores: number[]): number => {
  if (scores.length === 0) return 0;
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
};

// 3) نوع دالة (Function Type)
export type Handler = (e: Event) => void;

export const runHandler = (event: Event, handler: Handler): void => {
  handler(event);
};

// 4) دالتان باستخدام Function Overloads
export function formatValue(value: string): string;
export function formatValue(value: number): string;
export function formatValue(value: string | number): string {
  if (typeof value === 'string') {
    return value.trim().toUpperCase();
  }
  return value.toFixed(2);
}

export function doubleInput(value: number): number;
export function doubleInput(value: string): string;
export function doubleInput(value: number | string): number | string {
  if (typeof value === 'number') {
    return value * 2;
  }
  return `${value}${value}`;
}
