import React from 'react';
import { cn } from '@/lib/utils';

interface NeoSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const NeoSelect: React.FC<NeoSelectProps> = ({
  label,
  error,
  options,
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
      <div className="relative">
        <select
          className={cn(
            'w-full px-4 py-3 bg-white border-4 border-black font-semibold appearance-none',
            'focus:outline-none focus:shadow-[4px_4px_0px_#000] focus:-translate-x-1 focus:-translate-y-1',
            'transition-all duration-100 cursor-pointer',
            error && 'border-red-500 bg-red-50',
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="mt-2 text-red-600 font-bold text-sm">{error}</p>
      )}
    </div>
  );
};
