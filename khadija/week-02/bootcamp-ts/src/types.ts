export type TaskStatus = 'مكتمل' | 'قيد التنفيذ';

export interface HeaderProps {
  title?: string;
}

export interface TaskCardProps {
  title: string;
  status: TaskStatus;
  onToggle: () => void;
}
