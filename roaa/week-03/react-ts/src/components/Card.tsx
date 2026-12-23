import type React from 'react';

export interface CardProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function Card({
  title = 'بطاقة',
  subtitle = '',
  children = null,
}: CardProps) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
      {children}
    </section>
  );
}