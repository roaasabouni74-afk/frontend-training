import { calculateFinalPrice, type Product, type User } from './objects.js';
import { getStatusMessage, type Status } from './unions.js';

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
