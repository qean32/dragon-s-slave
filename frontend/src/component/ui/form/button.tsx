import React from 'react';
import { cn } from '@/lib/func';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    icon?: React.ReactNode;
    fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
    primary:
        'bg-dragon text-dragon-text-primary outline-dragon ' +
        'hover:shadow-[0_0_16px_rgba(139,30,30,0.5)]',
    secondary:
        'text-dragon-text-primary outline-2 outline-dragon/70 ' +
        'hover:shadow-[0_0_16px_rgba(139,30,30,0.35)]',
    ghost:
        'bg-transparent text-dragon-text-primary outline-transparent ' +
        'hover:shadow-[0_0_12px_rgba(139,30,30,0.25)]',
    danger:
        'bg-dragon-dark text-white outline-dragon-dark ' +
        'hover:shadow-[0_0_16px_rgba(94,21,21,0.55)]',
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-2 py-1.5 text-[13px]',
    md: 'px-3 py-2 text-sm sm:px-3.5 sm:py-2.5',
    lg: 'px-4 py-3 text-base sm:px-5 sm:py-3.5 2xl:px-6 2xl:py-4',
};

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    icon,
    fullWidth = false,
    className,
    ...rest
}) => (
    <button
        className={cn(
            'relative inline-flex min-w-0 items-center justify-center gap-2',
            'font-semibold tracking-wide',
            'rounded-md',
            'outline',
            'cursor-pointer select-none',
            'transition-shadow duration-200 ease-out',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            variantStyles[variant],
            sizeStyles[size],
            fullWidth && 'w-full',
            className,
        )}
        disabled={rest.disabled || loading}
        aria-busy={loading}
        {...rest}
    >
        {loading ? (
            <span className="h-3.5 w-3.5 shrink-0 animate-dragon-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
            icon
        )}
        <span className="truncate">{children}</span>
    </button>
);
