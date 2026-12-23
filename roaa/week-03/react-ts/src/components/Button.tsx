import type React from 'react';

export interface ButtonProps extends React.ComponentProps<'button'> {
  variant: 'primary' | 'secondary';
  children: React.ReactNode;
}

export function Button({
  variant,
  children,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}