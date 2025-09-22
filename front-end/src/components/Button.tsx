import type { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
 variant?: 'primary' | 'secondary' | 'ghost';
 isLoading?: boolean;
};

export function Button({ variant = 'primary', isLoading = false, disabled, children, ...props }: ButtonProps) {
 const base = 'btn';
 const variants: Record<string, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
 };
 return (
  <button disabled={disabled || isLoading} className={`${base} ${variants[variant]}`} {...props}>
   {isLoading ? 'Carregando...' : children}
  </button>
 );
}


