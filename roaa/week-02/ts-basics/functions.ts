// 1. دالة بمعامل اختياري ومعامل افتراضي
export function greetUser(name: string, greeting: string = 'مرحباً', title?: string): string {
  return title ? `${greeting} ${title} ${name}` : `${greeting} ${name}`;
}

// 2. دالة باستخدام rest parameters
export function sumAll(...numbers: number[]): number {
  return numbers.reduce((total, current) => total + current, 0);
}

// 3. تعريف function type
export type Handler = (e: Event) => void;

export function registerHandler(handler: Handler): Handler {
  return (e: Event) => {
    handler(e);
  };
}

// 4. الدالة الأولى بـ function overloads
export function formatValue(value: string): string;
export function formatValue(value: number): string;
export function formatValue(value: string | number): string {
  if (typeof value === 'string') {
    return value.trim().toUpperCase();
  }
  return value.toFixed(2);
}

// 5. الدالة الثانية بـ function overloads
export function combine(a: string, b: string): string;
export function combine(a: number, b: number): number;
export function combine(a: string | number, b: string | number): string | number {
  if (typeof a === 'string' && typeof b === 'string') {
    return `${a} ${b}`;
  }
  if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }
  throw new Error('يجب أن يكون المعاملان من نفس النوع');
}