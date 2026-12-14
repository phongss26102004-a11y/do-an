import React from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const Button: React.FC<ButtonProps> = ({
  children,
  className,
  loading,
  disabled,
  variant = 'primary',
  size = 'md',
  ...props
}) => {
  const variants = {
    primary: 'bg-brand-gradient text-white shadow-glow hover:brightness-110 disabled:bg-none disabled:bg-slate-300 disabled:shadow-none',
    secondary: 'bg-secondary text-white hover:brightness-110',
    outline: 'ring-1 ring-primary-200 bg-white text-primary hover:bg-primary-50',
    ghost: 'text-primary hover:bg-primary-50',
  };

  const sizes = {
    sm: 'px-3.5 h-9 text-sm',
    md: 'px-5 h-11 text-base',
    lg: 'px-8 h-13 text-lg',
  };

  return (
    <button
      className={cn(
        'flex items-center justify-center rounded-xl transition-all font-semibold disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        loading && 'opacity-70 cursor-wait',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
