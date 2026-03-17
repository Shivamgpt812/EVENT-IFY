import React from 'react';
import { cn } from '@/lib/utils';

interface DataPoint {
  label: string;
  value: number;
  color?: string;
}

interface SimpleBarChartProps {
  data: DataPoint[];
  maxValue?: number;
  className?: string;
  showValues?: boolean;
}

export const SimpleBarChart: React.FC<SimpleBarChartProps> = ({
  data,
  maxValue,
  className,
  showValues = true,
}) => {
  const max = maxValue || Math.max(...data.map(d => d.value));
  
  return (
    <div className={cn('space-y-3', className)}>
      {data.map((item, index) => {
        const percentage = (item.value / max) * 100;
        const barColor = item.color || (index % 3 === 0 ? '#FF6B6B' : index % 3 === 1 ? '#FFD93D' : '#C4B5FD');
        
        return (
          <div key={item.label} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm uppercase">{item.label}</span>
              {showValues && (
                <span className="font-black text-sm">{item.value}</span>
              )}
            </div>
            <div className="h-8 bg-white border-4 border-black relative">
              <div
                className="h-full border-r-4 border-black transition-all duration-500"
                style={{ 
                  width: `${percentage}%`,
                  backgroundColor: barColor
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
