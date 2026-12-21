// متى أستخدم Generics بدل union؟
// أستخدم Generics عندما أريد أن يحافظ الكود على نفس النوع الذي تم تمريره (مثل دالة تُرجع نفس نوع عناصر المصفوفة المدخلة، أو نوع ApiResponse يتغير فيه data حسب الطلب) بدون فقدان دقة النوع أو تكرار الكود.
// أما union فأستخدمه عندما تكون القيمة محصورة في مجموعة محددة ومعروفة من الأنواع مسبقاً (مثل string | number | null).

// 1. دالة first
export function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

// 2. نوع ApiResponse
export type ApiResponse<T> = {
  data: T;
  error: string | null;
};

// 3. دالة fetchJson مع معالجة الأخطاء
export async function fetchJson<T>(url: string): Promise<ApiResponse<T | null>> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return {
        data: null,
        error: `فشل الطلب برمز الحالة: ${response.status}`,
      };
    }
    const data: T = await response.json();
    return {
      data,
      error: null,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'حدث خطأ غير متوقع';
    return {
      data: null,
      error: message,
    };
  }
}

// 4. دالة getProp مع قيد على النوع
export function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}