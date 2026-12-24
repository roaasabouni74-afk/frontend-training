import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function Card({ title, subtitle, children }: CardProps) {
  return (
    <section
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '16px',
        marginBottom: '16px',
        textAlign: 'right',
      }}
    >
      <h2 style={{ margin: '0 0 4px 0' }}>{title}</h2>
      {subtitle ? (
        <p style={{ margin: '0 0 12px 0', color: '#64748b', fontSize: '14px' }}>
          {subtitle}
        </p>
      ) : null}
      <div>{children}</div>
    </section>
  );
}