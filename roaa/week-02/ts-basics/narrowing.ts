// نوع User المستخدم للتحقق من البيانات
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

// 1. دالة تستقبل string | number | null وتستخدم typeof و truthiness narrowing
export function describeInput(value: string | number | null): string {
  if (value === null) {
    return 'لا توجد قيمة';
  }
  if (typeof value === 'string') {
    return value.trim() ? `نص: ${value.trim()}` : 'نص فارغ';
  }
  return `رقم: ${value}`;
}

// 2. مثال instanceof narrowing
export function formatError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return 'حدث خطأ غير متوقع';
}

// 3. مثال in narrowing
type Dog = { bark: () => string };
type Cat = { meow: () => string };

export function makeSound(pet: Dog | Cat): string {
  if ('bark' in pet) {
    return pet.bark();
  }
  return pet.meow();
}

// 4. type guard مخصص للتحقق من User
export function isUser(x: unknown): x is User {
  if (typeof x !== 'object' || x === null) {
    return false;
  }
  return (
    'id' in x &&
    typeof x.id === 'number' &&
    'firstName' in x &&
    typeof x.firstName === 'string' &&
    'lastName' in x &&
    typeof x.lastName === 'string' &&
    'email' in x &&
    typeof x.email === 'string'
  );
}

// 5. discriminated union مع تحقق شامل بـ never في switch
export type NotificationState =
  | { status: 'loading' }
  | { status: 'success'; message: string }
  | { status: 'error'; reason: string };

export function getNotificationText(state: NotificationState): string {
  switch (state.status) {
    case 'loading':
      return 'جاري التحميل...';
    case 'success':
      return state.message;
    case 'error':
      return `خطأ: ${state.reason}`;
    default: {
      const exhaustiveCheck: never = state;
      return exhaustiveCheck;
    }
  }
}

// 6. تحليل JSON من الرابط إلى User عبر type guard بدل as
export async function fetchFirstUser(): Promise<User | null> {
  const response = await fetch('https://dummyjson.com/users/1');
  if (!response.ok) {
    throw new Error('فشل جلب بيانات المستخدم');
  }
  const data: unknown = await response.json();
  if (isUser(data)) {
    return data;
  }
  return null;
}