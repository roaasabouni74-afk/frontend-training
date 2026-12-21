// تعريف User الخاص ببيانات DummyJSON (يمكنك لاحقاً نقله أو فصله)
export interface DummyJsonUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
}

// 1) تضييق النوع باستخدام typeof
export const describePrimitive = (input: string | number | boolean): string => {
  if (typeof input === 'string') {
    return `نص بطول ${input.length}`;
  }
  if (typeof input === 'number') {
    return `رقم: ${input.toFixed(1)}`;
  }
  return input ? 'قيمة منطقية: صحيح' : 'قيمة منطقية: خطأ';
};

// 2) تضييق النوع باستخدام instanceof
export const formatErrorMessage = (error: Error | string): string => {
  if (error instanceof Error) {
    return `خطأ: ${error.message}`;
  }
  return `رسالة: ${error}`;
};

// 3) تضييق النوع باستخدام in
type EmailNotification = { email: string; subject: string };
type SmsNotification = { phone: string; text: string };

export const sendNotification = (notification: EmailNotification | SmsNotification): string => {
  if ('email' in notification) {
    return `إرسال بريد إلى ${notification.email}: ${notification.subject}`;
  }
  return `إرسال رسالة نصية إلى ${notification.phone}: ${notification.text}`;
};

// 4) Truthiness narrowing + دالة تستقبل string | number | null
export const handleNullableValue = (value: string | number | null): string => {
  if (value === null) {
    return 'لا توجد قيمة (null)';
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed ? `النص: ${trimmed}` : 'نص فارغ';
  }
  return `الرقم: ${value}`;
};

// 5) Type Guard مخصص للتحقق من أن القيمة تطابق DummyJsonUser بدون استخدام as أو any
export function isUser(x: unknown): x is DummyJsonUser {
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
    typeof x.email === 'string' &&
    'age' in x &&
    typeof x.age === 'number'
  );
}

// 6) Discriminated Union مع switch وتحقق شامل باستخدام never
export type ApiState =
  | { status: 'loading' }
  | { status: 'success'; data: DummyJsonUser }
  | { status: 'error'; message: string };

const assertNever = (value: never): never => {
  throw new Error(`حالة غير متوقعة: ${JSON.stringify(value)}`);
};

export const renderApiState = (state: ApiState): string => {
  switch (state.status) {
    case 'loading':
      return 'جاري التحميل...';
    case 'success':
      return `تم جلب المستخدم: ${state.data.firstName} ${state.data.lastName}`;
    case 'error':
      return `حدث خطأ: ${state.message}`;
    default:
      return assertNever(state);
  }
};

// 7) تحليل استجابة JSON من https://dummyjson.com/users/1 عبر Type Guard بدل as
export const parseDummyUser = (json: unknown): DummyJsonUser | null => {
  if (isUser(json)) {
    return json;
  }
  return null;
};

export const fetchDummyUser = async (): Promise<DummyJsonUser | null> => {
  const response = await fetch('https://dummyjson.com/users/1');
  if (!response.ok) {
    return null;
  }
  const data: unknown = await response.json();
  return parseDummyUser(data);
};
