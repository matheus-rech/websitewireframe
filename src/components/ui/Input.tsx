import React, { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: 'default' | 'outlined' | 'filled';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, variant = 'default', icon, iconPosition = 'left', ...props }, ref) => {
    const baseStyles = 'w-full px-3 py-2 text-base border rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md focus:shadow-lg transform focus:scale-[1.01]';

    const variants = {
      default: 'border-gray-300 hover:border-gray-400 focus:border-primary focus:ring-primary',
      outlined: 'border-gray-300 bg-transparent hover:border-gray-400 focus:border-primary focus:ring-primary',
      filled: 'border-gray-200 bg-gray-50 hover:bg-gray-100 focus:border-primary focus:ring-primary focus:bg-white'
    };

    const errorStyles = error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : '';

    return (
      <div className="space-y-1 group">
        {label && (
          <label className="block text-sm font-medium text-gray-700 transition-colors duration-200 group-focus-within:text-primary">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 transition-colors duration-200 group-focus-within:text-primary">
              {icon}
            </div>
          )}
          <input
            className={cn(
              baseStyles,
              variants[variant],
              errorStyles,
              icon && iconPosition === 'left' && 'pl-10',
              icon && iconPosition === 'right' && 'pr-10',
              className
            )}
            ref={ref}
            {...props}
          />
          {icon && iconPosition === 'right' && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400 transition-colors duration-200 group-focus-within:text-primary">
              {icon}
            </div>
          )}
        </div>
        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-gray-500 text-sm">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input, type InputProps };