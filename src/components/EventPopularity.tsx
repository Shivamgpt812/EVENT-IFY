import { Flame, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getPopularity, getEvents } from '@/lib/data';
import { cn } from '@/lib/utils';

export const EventPopularity: React.FC = () => {
  const popularityData = getPopularity();
  const events = getEvents();

  const getEventName = (eventId: string) => {
    const event = events.find(e => e._id === eventId);
    return event?.title || 'Unknown Event';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return TrendingUp;
      case 'down':
        return TrendingDown;
      default:
        return Minus;
    }
  };

  return (
    <NeoCard rotation={1}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FF6B6B] border-4 border-black flex items-center justify-center">
            <Flame className="w-5 h-5" />
          </div>
          Popularity Score
        </h2>
        <NeoBadge variant="primary" rotation={-2}>Trending</NeoBadge>
      </div>

      <div className="space-y-3">
        {popularityData.map((pop, index) => {
          const TrendIcon = getTrendIcon(pop.trend);
          const fireArray = Array(pop.fireCount).fill(null);

          return (
            <div
              key={pop._id}
              className={cn(
                'p-4 border-4 border-black transition-all',
                'hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer',
                index === 0 ? 'bg-[#FFD93D]/30' : 'bg-white'
              )}
              style={{ transform: `rotate(${index % 2 === 0 ? 0.3 : -0.3}deg)` }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-bold text-sm truncate flex-1 pr-2">
                  {getEventName(pop.eventId)}
                </p>
                <div className="flex items-center gap-2">
                  <TrendIcon
                    className={cn(
                      'w-4 h-4',
                      pop.trend === 'up' ? 'text-green-600' : pop.trend === 'down' ? 'text-red-600' : 'text-black/40'
                    )}
                  />
                  <span className="font-black text-lg">{pop.score}</span>
                </div>
              </div>

              {/* Fire Rating */}
              <div className="flex items-center gap-1">
                {fireArray.map((_, i) => (
                  <Flame
                    key={i}
                    className={cn(
                      'w-5 h-5',
                      i < 3 ? 'text-[#FF6B6B] fill-[#FF6B6B]' : 'text-[#FFD93D] fill-[#FFD93D]'
                    )}
                  />
                ))}
                <span className="ml-2 text-xs font-bold uppercase text-black/60">
                  {pop.fireCount === 5 ? 'Hot!' : pop.fireCount === 4 ? 'Trending' : 'Popular'}
                </span>
              </div>

              {/* Score Bar */}
              <div className="mt-2 h-3 bg-[#FFFDF5] border-2 border-black">
                <div
                  className={cn(
                    'h-full border-r-2 border-black transition-all duration-500',
                    pop.score >= 90 ? 'bg-[#FF6B6B]' : pop.score >= 75 ? 'bg-[#FFD93D]' : 'bg-[#C4B5FD]'
                  )}
                  style={{ width: `${pop.score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t-4 border-black">
        <p className="text-xs font-bold uppercase text-black/60 mb-2">Rating Guide</p>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-[#FF6B6B] fill-[#FF6B6B]" />
            <span className="text-xs font-bold">Hot (90+)</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-[#FFD93D] fill-[#FFD93D]" />
            <span className="text-xs font-bold">Trending (75+)</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-[#C4B5FD] fill-[#C4B5FD]" />
            <span className="text-xs font-bold">Popular (60+)</span>
          </div>
        </div>
      </div>
    </NeoCard>
  );
};
