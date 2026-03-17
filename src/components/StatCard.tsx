import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  color?: 'primary' | 'secondary' | 'muted';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  trend = 'neutral',
  trendValue = '0%',
  color = 'primary',
}) => {
  const colors = {
    primary: 'bg-[#FF6B6B]',
    secondary: 'bg-[#FFD93D]',
    muted: 'bg-[#C4B5FD]',
  };

  const trendIcons = {
    up: TrendingUp,
    down: TrendingDown,
    neutral: Minus,
  };

  const TrendIcon = trendIcons[trend];

  return (
    <NeoCard className="relative overflow-hidden">
      {/* Decorative circle */}
      <div className={cn(
        'absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-60',
        colors[color]
      )} />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={cn(
            'w-12 h-12 border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_#000]',
            colors[color]
          )}>
            <Icon className="w-6 h-6" />
          </div>
          {trend && (
            <div className={cn(
              'flex items-center gap-1 px-2 py-1 border-2 border-black font-bold text-xs',
              trend === 'up' && 'bg-green-400',
              trend === 'down' && 'bg-red-400',
              trend === 'neutral' && 'bg-gray-200'
            )}>
              <TrendIcon className="w-3 h-3" />
              {trendValue}
            </div>
          )}
        </div>
        
        <h3 className="text-sm font-bold uppercase tracking-wider text-black/60 mb-1">
          {title}
        </h3>
        <p className="text-4xl font-black">{value}</p>
      </div>
    </NeoCard>
  );
};
