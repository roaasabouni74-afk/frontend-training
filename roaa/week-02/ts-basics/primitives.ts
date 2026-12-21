export const title: string = 'TypeScript Basics';
export const lessonCount: number = 6;
export const isCompleted: boolean = false;

export const scores: number[] = [85, 92, 95];
export const userTuple: [string, number] = ['Roaa', 2];

export function describeUnknown(value: unknown): string {
  if (typeof value === 'string') {
    return `نص بطول ${value.length}`;
  }
  if (typeof value === 'number') {
    return `رقم: ${value}`;
  }
  return 'قيمة غير معروفة';
}

export function average(values: readonly number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, current) => acc + current, 0);
  return sum / values.length;
}