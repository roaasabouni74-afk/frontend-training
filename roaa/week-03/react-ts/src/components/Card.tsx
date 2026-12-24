<<<<<<< HEAD
﻿import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function Card({ title, subtitle, children }: CardProps) {
  return (
    <section>
=======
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
>>>>>>> origin/main
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
      {children}
    </section>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
