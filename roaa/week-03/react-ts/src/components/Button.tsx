import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  children,
  style,
  ...props
}: ButtonProps) {
  const isPrimary = variant === 'primary';
  return (
    <button
      {...props}
      style={{
        padding: '8px 14px',
        borderRadius: '8px',
        border: isPrimary ? 'none' : '1px solid #cbd5e1',
        backgroundColor: isPrimary ? '#2563eb' : '#f8fafc',
        color: isPrimary ? '#ffffff' : '#0f172a',
        cursor: 'pointer',
        marginInlineStart: '6px',
        ...style,
      }}
    >
      {children}
    </button>
  );
}