// الفرق العملي: interface ممتاز لوصف الكائنات وقابل للتوسيع/الدمج (declaration merging)،
// بينما type أوسع ويدعم الاتحادات (unions) والتقاطعات والـ tuples والأنواع البدائية.

export interface User {
  readonly id: number;
  name: string;
  email?: string;
}

export type Product = {
  readonly sku: string;
  title: string;
  price: number;
  discountPercent?: number;
};

export const formatUserLabel = (user: User): string => {
  return user.email ? `${user.name} (${user.email})` : user.name;
};

export const calculateFinalPrice = (product: Product): number => {
  const discount = product.discountPercent ?? 0;
  return product.price - (product.price * discount) / 100;
};
