import React from 'react';
import { cn } from '@/lib/utils';

interface NeoBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'muted' | 'outline';
  children: React.ReactNode;
  rotation?: number;
}

export const NeoBadge: React.FC<NeoBadgeProps> = ({
  variant = 'primary',
  children,
  rotation = 0,
  className,
  ...props
}) => {
  const variants = {
    primary: 'bg-[#FF6B6B] border-4 border-black',
    secondary: 'bg-[#FFD93D] border-4 border-black',
    muted: 'bg-[#C4B5FD] border-4 border-black',
    outline: 'bg-white border-4 border-black',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 font-bold text-sm uppercase',
        variants[variant],
        className
      )}
      style={{ transform: rotation !== 0 ? `rotate(${rotation}deg)` : undefined }}
      {...props}
    >
      {children}
    </span>
  );
};
