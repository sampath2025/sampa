import React from 'react';
import { clsx, type ClassValue } from 'clsx';

function cn(...inputs: ClassValue[]) {
    return clsx(inputs);
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    hoverEffect?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, hoverEffect = false, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "bg-card text-card-foreground rounded-lg border shadow-sm",
                    hoverEffect && "transition-transform hover:-translate-y-1 hover:shadow-md cursor-pointer",
                    className
                )}
                style={{
                    backgroundColor: 'var(--card)',
                    color: 'var(--card-foreground)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--shadow-sm)',
                    padding: '1.5rem'
                }}
                {...props}
            >
                {children}
            </div>
        );
    }
);
Card.displayName = "Card";
