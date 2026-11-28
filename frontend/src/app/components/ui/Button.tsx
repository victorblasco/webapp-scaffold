import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 'action' | 'form' | 'soft-primary' | 'soft-secondary' | 'soft-danger' | 'soft-success';

type ButtonProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: ButtonVariant;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
};

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary-600 hover:bg-primary-700 text-white disabled:bg-primary-400',
  secondary: 'bg-base-600 hover:bg-base-700 text-white disabled:bg-base-400',
  danger: 'bg-red-600 hover:bg-red-700 text-white disabled:bg-red-400',
  success: 'bg-green-600 hover:bg-green-700 text-white disabled:bg-green-400',
  action: 'bg-primary-600 hover:bg-primary-700 text-white disabled:bg-primary-400',
  form: 'bg-base-600 hover:bg-base-700 text-white disabled:bg-base-400',
  'soft-primary': 'bg-primary-50 text-primary-700 hover:bg-primary-100 dark:bg-primary-500/20 dark:text-primary-300 dark:hover:bg-primary-500/30',
  'soft-secondary': 'bg-base-100 text-base-700 hover:bg-base-200 dark:bg-base-700 dark:text-base-300 dark:hover:bg-base-600',
  'soft-danger': 'bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-500/20 dark:text-red-300 dark:hover:bg-red-500/30',
  'soft-success': 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/20 dark:text-emerald-300 dark:hover:bg-emerald-500/30',
};

export function Button({
  children,
  icon,
  variant = 'primary',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center gap-1.5 px-3 py-1.5 text-sm
        rounded-md shadow-sm transition-colors
        disabled:cursor-not-allowed disabled:opacity-70
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
