import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
    className?: string;
}

export function Badge({
    children,
    variant = 'secondary',
    className = '',
}: BadgeProps) {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors duration-200";

    const variants = {
        primary: "bg-primary/15 text-primary",
        secondary: "bg-secondary text-secondary-foreground",
        success: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
        warning: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
        danger: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
        outline: "border border-border text-muted-foreground"
    };

    return (
        <span className={`${baseClasses} ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
}
