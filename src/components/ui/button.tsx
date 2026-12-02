import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

import { triggerHaptic } from '@/lib/haptics';
import { SPRING } from '@/lib/motion';

import { HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: 'default' | 'outline' | 'destructive' | 'secondary' | 'ghost';
  isLoading?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', isLoading, children, disabled, onClick, ...props }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      // Unified haptic feedback
      triggerHaptic('light');
      onClick?.(e);
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.95 }}
        transition={SPRING.snappy}
        disabled={disabled || isLoading}
        onClick={handleClick}
        className={cn(
          "group relative inline-flex items-center justify-center gap-2.5 rounded-full border font-bold uppercase tracking-wide transition-all duration-200 px-7 py-3.5 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed",

          // Variants (Black & Gold palette matching Links page)
          variant === 'default' && "bg-[#c9a747] border-[#c9a747] text-[#010101] hover:bg-[#efd689] hover:border-[#efd689]",
          variant === 'outline' && "bg-[#090909] border-white/[0.16] text-[#f5f5f5] hover:border-[#c9a747]/60 hover:text-[#c9a747]",
          variant === 'destructive' && "bg-[#c9a747]/15 border-[#c9a747]/40 text-[#c9a747] hover:bg-[#c9a747] hover:text-[#010101]",
          variant === 'secondary' && "bg-[#f5f5f5] border-[#f5f5f5] text-[#010101] hover:bg-[#efd689] hover:border-[#efd689]",
          variant === 'ghost' && "bg-transparent border-transparent text-[#c9a747] hover:bg-white/[0.06]",

          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">
          {isLoading && <Loader2 className="animate-spin" size={18} />}
          {children}
        </span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button };
