'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CustomButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export default function CustomButton({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className = '',
  onClick,
  disabled = false,
  type = 'button',
}: CustomButtonProps) {
  const baseClasses =
    'relative overflow-hidden rounded-full font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center min-h-[44px]';

  const variantClasses = {
    primary: 'bg-coral hover:bg-coral-hover text-ink shadow-[0_6px_20px_rgba(255,107,69,0.28)]',
    secondary: 'bg-ink hover:bg-ink/90 text-bone',
    ghost: 'border border-ink/20 text-ink hover:border-coral hover:text-coral bg-transparent',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs sm:text-sm',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={isLoading || disabled}
      onClick={onClick}
      type={type}
    >
      {isLoading ? (
        <div className="flex items-center justify-center gap-2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </motion.button>
  );
}
