import React from 'react';
import { cn } from '@/lib/utils';

interface DataPoint {
  label: string;
  value: number;
}

interface SimpleLineChartProps {
  data: DataPoint[];
  color?: string;
  fillColor?: string;
  className?: string;
  height?: number;
}

export const SimpleLineChart: React.FC<SimpleLineChartProps> = ({
  data,
  color = '#FF6B6B',
  fillColor = 'rgba(255, 107, 107, 0.2)',
  className,
  height = 200,
}) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;
  
  const padding = 20;
  const chartWidth = 100 - (padding * 2 / 3);
  const chartHeight = height - 40;
  
  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * chartWidth;
    const y = padding + chartHeight - ((d.value - minValue) / range) * chartHeight;
    return { x, y, value: d.value, label: d.label };
  });
  
  const pathD = points.map((p, i) => 
    `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
  ).join(' ');
  
  const areaD = `${pathD} L ${points[points.length - 1].x} ${padding + chartHeight} L ${points[0].x} ${padding + chartHeight} Z`;
  
  return (
    <div className={cn('w-full', className)}>
      <svg 
        viewBox={`0 0 100 ${height}`} 
        className="w-full"
        preserveAspectRatio="none"
        style={{ height }}
      >
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map(i => (
          <line
            key={i}
            x1={padding}
            y1={padding + (i / 4) * chartHeight}
            x2={100 - padding}
            y2={padding + (i / 4) * chartHeight}
            stroke="#000"
            strokeWidth="0.3"
            strokeDasharray="2,2"
          />
        ))}
        
        {/* Area fill */}
        <path
          d={areaD}
          fill={fillColor}
        />
        
        {/* Line */}
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="1"
        />
        
        {/* Data points */}
        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="2"
              fill={color}
              stroke="#000"
              strokeWidth="0.5"
            />
          </g>
        ))}
      </svg>
      
      {/* X-axis labels */}
      <div className="flex justify-between px-4 mt-2">
        {data.map((d, i) => (
          <span key={i} className="text-xs font-bold uppercase">
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
};
