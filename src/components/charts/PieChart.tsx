import React from 'react';
import { cn } from '@/lib/utils';

interface PieSlice {
  label: string;
  value: number;
  color: string;
}

interface PieChartProps {
  data: PieSlice[];
  className?: string;
  size?: number;
}

export const PieChart: React.FC<PieChartProps> = ({
  data,
  className,
  size = 200,
}) => {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let currentAngle = 0;
  
  const slices = data.map(d => {
    const angle = (d.value / total) * 360;
    const startAngle = currentAngle;
    currentAngle += angle;
    return { ...d, angle, startAngle };
  });
  
  const getCoordinates = (angle: number, radius: number) => {
    const radian = (angle - 90) * (Math.PI / 180);
    return {
      x: 50 + radius * Math.cos(radian),
      y: 50 + radius * Math.sin(radian),
    };
  };
  
  return (
    <div className={cn('flex flex-col items-center', className)}>
      <svg 
        viewBox="0 0 100 100" 
        className="border-4 border-black"
        style={{ width: size, height: size }}
      >
        {slices.map((slice, i) => {
          const start = getCoordinates(slice.startAngle, 45);
          const end = getCoordinates(slice.startAngle + slice.angle, 45);
          const largeArc = slice.angle > 180 ? 1 : 0;
          
          return (
            <path
              key={i}
              d={`M 50 50 L ${start.x} ${start.y} A 45 45 0 ${largeArc} 1 ${end.x} ${end.y} Z`}
              fill={slice.color}
              stroke="#000"
              strokeWidth="1"
            />
          );
        })}
        
        {/* Center hole for donut effect */}
        <circle cx="50" cy="50" r="20" fill="#FFFDF5" stroke="#000" strokeWidth="2" />
      </svg>
      
      {/* Legend */}
      <div className="mt-4 space-y-2">
        {slices.map((slice, i) => (
          <div key={i} className="flex items-center gap-2">
            <div 
              className="w-4 h-4 border-2 border-black"
              style={{ backgroundColor: slice.color }}
            />
            <span className="text-sm font-bold">{slice.label}</span>
            <span className="text-sm text-black/60">({Math.round((slice.value / total) * 100)}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
};
