import { forwardRef, type InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
 label?: string;
 error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
 ({ label, error, className = '', ...props }, ref) => {
  return (
   <label className="block text-sm">
    {label && <span className="form-label">{label}</span>}
    <input
     ref={ref}
     className={`input ${error ? 'error' : ''} ${className}`}
     {...props}
    />
    {error && <span className="error-text">{error}</span>}
   </label>
  );
 }
);


