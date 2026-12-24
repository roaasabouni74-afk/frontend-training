import type React from 'react';

type ButtonVariant = 'primary' | 'secondary';

interface ButtonProps extends React.ComponentProps<'button'> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const Button = ({
  variant = 'primary',
  children,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) => {
  const variantClasses =
    variant === 'primary'
      ? 'bg-slate-900 text-white hover:bg-slate-800'
      : 'bg-slate-200 text-slate-900 hover:bg-slate-300';

  return (
    <button
      type={type}
      className={`rounded px-4 py-2 text-sm font-medium ${variantClasses} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
