import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, PropsWithChildren {
  variant?: 'primary' | 'secondary';
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const base = 'rounded-2xl px-4 py-2 font-semibold transition-transform hover:-translate-y-0.5';
  const variants = {
    primary: 'bg-momentumBlue text-paperOffWhite',
    secondary: 'bg-leanBlue text-trustNavy'
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
