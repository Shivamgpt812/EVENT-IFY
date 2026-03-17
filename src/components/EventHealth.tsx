import { Heart, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getEventHealth, getEvents, getHealthScoreColor, formatCurrency } from '@/lib/data';

export const EventHealthScores: React.FC = () => {
  const healthData = getEventHealth();
  const events = getEvents();

  const getEventName = (eventId: string) => {
    const event = events.find(e => e._id === eventId);
    return event?.title || 'Unknown Event';
  };

  const getTrendIcon = (score: number) => {
    if (score >= 90) return TrendingUp;
    if (score >= 70) return Minus;
    return TrendingDown;
  };

  return (
    <NeoCard rotation={-1}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <Heart className="w-6 h-6 text-[#FF6B6B]" />
          Event Health
        </h2>
        <NeoBadge variant="primary" rotation={2}>Live</NeoBadge>
      </div>

      <div className="space-y-3">
        {healthData.map((health, index) => {
          const scoreColor = getHealthScoreColor(health.score);
          const TrendIcon = getTrendIcon(health.score);
          const fillPercentage = health.score;

          return (
            <div
              key={health._id}
              className="p-4 bg-white border-4 border-black hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer"
              style={{ transform: `rotate(${index % 2 === 0 ? 0.3 : -0.3}deg)` }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-bold truncate flex-1">{getEventName(health.eventId)}</p>
                <div className="flex items-center gap-2">
                  <TrendIcon className="w-4 h-4" style={{ color: scoreColor }} />
                  <span className="font-black text-xl" style={{ color: scoreColor }}>
                    {health.score}%
                  </span>
                </div>
              </div>

              {/* Health Bar */}
              <div className="h-4 bg-[#FFFDF5] border-2 border-black mb-2">
                <div
                  className="h-full border-r-2 border-black transition-all duration-500"
                  style={{
                    width: `${fillPercentage}%`,
                    backgroundColor: scoreColor,
                  }}
                />
              </div>

              {/* Stats */}
              <div className="flex justify-between text-xs">
                <span className="font-medium text-black/60">
                  {health.ticketsSold}/{health.capacity} tickets
                </span>
                <span className="font-medium text-black/60">
                  {health.checkInRate}% check-in
                </span>
                <span className="font-bold">{formatCurrency(health.revenue)}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t-4 border-black">
        <p className="text-xs font-bold uppercase text-black/60 mb-2">Score Guide</p>
        <div className="flex flex-wrap gap-2">
          {[
            { min: 90, label: 'Excellent', color: '#22C55E' },
            { min: 75, label: 'Good', color: '#FFD93D' },
            { min: 60, label: 'Fair', color: '#FB923C' },
            { min: 0, label: 'Poor', color: '#EF4444' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-1 px-2 py-1 border-2 border-black"
              style={{ backgroundColor: item.color }}
            >
              <span className="text-xs font-bold">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </NeoCard>
  );
};
