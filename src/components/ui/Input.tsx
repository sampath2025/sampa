import React from 'react';
import { clsx, type ClassValue } from 'clsx';

function cn(...inputs: ClassValue[]) {
    return clsx(inputs);
}

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> { }

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, ...props }, ref) => {
        return (
            <input
                type={type}
                className={cn(
                    "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                    className
                )}
                style={{
                    borderColor: 'var(--input)',
                    backgroundColor: 'var(--background)', // or transparent
                    height: '2.5rem',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.5rem 0.75rem',
                    width: '100%',
                    outline: 'none'
                }}
                ref={ref}
                {...props}
            />
        );
    }
);
Input.displayName = "Input";
