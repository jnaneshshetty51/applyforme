import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

export function Input({ label, error, icon, className = '', id, ...props }: InputProps) {
    const inputId = id || props.name;

    return (
        <div className="flex flex-col gap-2 w-full">
            {label && (
                <label htmlFor={inputId} className="text-sm font-medium text-foreground">
                    {label}
                </label>
            )}
            <div className="relative flex items-center">
                {icon && (
                    <div className="absolute left-3 text-muted-foreground pointer-events-none">
                        {icon}
                    </div>
                )}
                <input
                    id={inputId}
                    className={`flex h-10 w-full rounded-lg border border-border bg-background px-3 text-[15px] text-foreground transition-all duration-200 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-secondary placeholder:text-muted-foreground ${error ? 'border-error focus:border-error focus:ring-error' : ''
                        } ${icon ? 'pl-10' : ''} ${className}`}
                    {...props}
                />
            </div>
            {error && <span className="text-xs text-error">{error}</span>}
        </div>
    );
}
