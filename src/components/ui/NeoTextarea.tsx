import React from 'react';
import { cn } from '@/lib/utils';

interface NeoTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const NeoTextarea: React.FC<NeoTextareaProps> = ({
  label,
  error,
  className,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block font-bold uppercase text-sm mb-2 tracking-wider">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          'w-full px-4 py-3 bg-white border-4 border-black font-semibold resize-none',
          'focus:outline-none focus:shadow-[4px_4px_0px_#000] focus:-translate-x-1 focus:-translate-y-1',
          'placeholder:text-black/50 transition-all duration-100',
          error && 'border-red-500 bg-red-50',
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-2 text-red-600 font-bold text-sm">{error}</p>
      )}
    </div>
  );
};
