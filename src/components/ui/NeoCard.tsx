import React from 'react';
import { cn } from '@/lib/utils';

interface NeoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
  rotation?: number;
}

export const NeoCard: React.FC<NeoCardProps> = ({
  children,
  hover = true,
  rotation = 0,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'bg-white border-4 border-black p-6',
        hover && 'shadow-[10px_10px_0px_#000] transition-all duration-200 hover:-translate-y-2 hover:shadow-[16px_16px_0px_#000]',
        !hover && 'shadow-[10px_10px_0px_#000]',
        className
      )}
      style={{ transform: rotation !== 0 ? `rotate(${rotation}deg)` : undefined }}
      {...props}
    >
      {children}
    </div>
  );
};
