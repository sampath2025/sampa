import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { Loader2 } from 'lucide-react';

/* Utility for classes - can be moved to lib/utils.ts later if needed */
function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    
    // Base styles
    const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";
    
    // Variants (using CSS modules or inline styles approach via utility classes logic for vanilla CSS usage)
    // Since we are using Vanilla CSS globally, we can define these classes in globals.css OR just use inline styles map or clsx with predefined global classes.
    // For simplicity and "Modern" feel, let's use a module or just scoped classes. But I defined global variables.
    // Let's rely on global utility classes or style objects. I'll use a style object map for clarity in this "Vanilla CSS" driven setup, 
    // BUT usually with Vanilla CSS in Next.js we use CSS Modules. Let's create a CSS module for buttons or just use globals.
    // Given the task is "Vanilla CSS", I will assume we can use CSS Modules `Button.module.css` OR keep it simple with global classes I added.
    // I haven't added specific button classes to globals.css yet. I should probably add them to `Button.module.css`.
    
    return (
      <button
        ref={ref}
        className={cn(
            "btn",
            `btn-${variant}`,
            `btn-${size}`,
            className
        )}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
