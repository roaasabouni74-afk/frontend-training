export type Status = 'pending' | 'approved' | 'rejected';

export type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rectangle'; width: number; height: number };

export function getStatusMessage(status: Status): string {
  switch (status) {
    case 'pending':
      return 'قيد الانتظار';
    case 'approved':
      return 'تمت الموافقة';
    case 'rejected':
      return 'مرفوض';
  }
}

export function calculateArea(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius * shape.radius;
    case 'rectangle':
      return shape.width * shape.height;
  }
}

export function calculatePerimeter(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return 2 * Math.PI * shape.radius;
    case 'rectangle':
      return 2 * (shape.width + shape.height);
  }
}

export function isApproved(status: Status): boolean {
  return status === 'approved';
}

export function addNumbers(a: number, b: number): number {
  return a + b;
}

export function toUpperCaseTrimmed(text: string): string {
  return text.trim().toUpperCase();
}

export function pickFirst<T>(items: readonly T[]): T | undefined {
  return items[0];
}