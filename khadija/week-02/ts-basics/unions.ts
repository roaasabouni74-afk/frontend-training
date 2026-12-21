export type Status = 'pending' | 'approved' | 'rejected';

export type Shape =
  { kind: 'circle'; radius: number } | { kind: 'rectangle'; width: number; height: number };

export const getStatusMessage = (status: Status): string => {
  switch (status) {
    case 'pending':
      return 'قيد المراجعة';
    case 'approved':
      return 'تمت الموافقة';
    case 'rejected':
      return 'مرفوض';
  }
};

export const calculateArea = (shape: Shape): number => {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius * shape.radius;
    case 'rectangle':
      return shape.width * shape.height;
  }
};
