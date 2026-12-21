// الفرق بين interface و type:
// - interface يُستخدم عادةً لوصف الكائنات (objects) ويدعم التوسعة (extends) والدمج (declaration merging).
// - type أشمل ويُستخدم للكائنات والاتحادات (unions) والـ tuples، ولا يقبل إعادة الدمج بنفس الاسم.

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

export function formatUserLabel(user: User): string {
  return user.email ? `${user.name} (${user.email})` : user.name;
}

export function calculateFinalPrice(product: Product): number {
  const discount = product.discountPercent ?? 0;
  return product.price * (1 - discount / 100);
}

export function updateUserName(user: User, name: string): User {
  return { ...user, name };
}
