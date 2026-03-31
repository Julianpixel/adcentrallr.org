import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, href, variant = 'primary', size = 'md', magnetic = true, children, ...props }, ref) => {
    const defaultRef = useRef<HTMLButtonElement>(null);
    const buttonRef = (ref as React.MutableRefObject<HTMLButtonElement>) || defaultRef;
    
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!magnetic || !buttonRef.current) return;
      const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
      const x = (e.clientX - (left + width / 2)) * 0.35; // Magnet strength
      const y = (e.clientY - (top + height / 2)) * 0.35;
      setPosition({ x, y });
    };

    const reset = () => {
      if (!magnetic) return;
      setPosition({ x: 0, y: 0 });
    };

    const variants = {
      primary: 'bg-brand-navy text-white hover:bg-brand-navy-light shadow-md hover:shadow-lg',
      secondary: 'bg-brand-gold text-white hover:bg-brand-gold-dark shadow-md hover:shadow-lg',
      outline: 'border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white',
      ghost: 'text-brand-navy hover:bg-brand-navy/10',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg font-medium',
    };

    const baseStyles = "relative inline-flex items-center justify-center font-semibold rounded-full overflow-hidden transition-all duration-300";

    const Wrapper = magnetic ? motion.button : "button";

    const content = (
      <Wrapper
        ref={buttonRef}
        onMouseMove={handleMouse}
        onMouseLeave={reset}
        animate={magnetic ? { x: position.x, y: position.y } : undefined}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...(props as any)}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Wrapper>
    );

    if (href) {
      return (
        <a href={href} className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-full">
          {content}
        </a>
      );
    }

    return content;
  }
);
Button.displayName = 'Button';
