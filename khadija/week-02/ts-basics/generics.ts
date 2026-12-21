// 1) دالة عامة لإرجاع أول عنصر من مصفوفة
export const first = <T>(arr: T[]): T | undefined => arr[0];

// 2) نوع استجابة موحد
export type ApiResponse<T> = {
  data: T;
  error: string | null;
};

// 3) دالة جلب JSON عامة مع معالجة الأخطاء والتحقق من الشكل عبر type guard
export const fetchJson = async <T>(
  url: string,
  isValid: (value: unknown) => value is T,
): Promise<ApiResponse<T | null>> => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return { data: null, error: `HTTP error: ${response.status}` };
    }

    const body: unknown = await response.json();
    if (!isValid(body)) {
      return { data: null, error: 'Invalid response shape' };
    }

    return { data: body, error: null };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Network error';
    return { data: null, error: message };
  }
};

// 4) قيد على النوع باستخدام keyof
export function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
