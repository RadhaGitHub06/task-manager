import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div
      className={`
        bg-white rounded-xl border border-neutral-200
        backdrop-blur-xs
        shadow-sm hover:shadow-md
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </div>
  );
};
