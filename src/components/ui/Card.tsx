import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    description?: string;
    footer?: React.ReactNode;
}

export function Card({ children, className = '', title, description, footer }: CardProps) {
    return (
        <div className={`rounded-lg border border-border bg-background text-foreground shadow-sm overflow-hidden flex flex-col ${className}`}>
            {(title || description) && (
                <div className="p-6 pb-4 flex flex-col gap-1">
                    {title && <h3 className="text-xl font-semibold leading-none tracking-tight">{title}</h3>}
                    {description && <p className="text-sm text-muted-foreground">{description}</p>}
                </div>
            )}
            <div className="px-6 pb-6 flex-1">
                {children}
            </div>
            {footer && (
                <div className="p-6 pt-4 border-t border-border bg-secondary/50 flex items-center">
                    {footer}
                </div>
            )}
        </div>
    );
}
