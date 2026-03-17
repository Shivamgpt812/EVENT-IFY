import { Users, CheckCircle, TrendingUp } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getEventHealth, getEvents } from '@/lib/data';
import { cn } from '@/lib/utils';

export const CheckInTracker: React.FC = () => {
  const healthData = getEventHealth().slice(0, 4);
  const events = getEvents();

  const getEventName = (eventId: string) => {
    const event = events.find(e => e._id === eventId);
    return event?.title || 'Unknown Event';
  };

  const totalCheckedIn = healthData.reduce((sum, h) => 
    sum + Math.round((h.ticketsSold * h.checkInRate) / 100), 0
  );
  const totalCapacity = healthData.reduce((sum, h) => sum + h.capacity, 0);

  return (
    <NeoCard rotation={-1}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-green-400 border-4 border-black flex items-center justify-center">
            <CheckCircle className="w-5 h-5" />
          </div>
          Live Check-ins
        </h2>
        <NeoBadge variant="primary" rotation={2}>Real-time</NeoBadge>
      </div>

      {/* Overall Stats */}
      <div className="p-4 bg-[#FFFDF5] border-4 border-black mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold uppercase text-sm">Total Checked In</span>
          <span className="text-2xl font-black">
            {totalCheckedIn} <span className="text-lg text-black/60">/ {totalCapacity}</span>
          </span>
        </div>
        <div className="h-6 bg-white border-4 border-black">
          <div
            className="h-full bg-green-400 border-r-4 border-black transition-all duration-500"
            style={{ width: `${(totalCheckedIn / totalCapacity) * 100}%` }}
          />
        </div>
        <p className="text-right text-sm font-bold mt-1">
          {Math.round((totalCheckedIn / totalCapacity) * 100)}% attendance rate
        </p>
      </div>

      {/* Individual Events */}
      <div className="space-y-3">
        {healthData.map((health, index) => {
          const checkedIn = Math.round((health.ticketsSold * health.checkInRate) / 100);
          const percentage = (checkedIn / health.capacity) * 100;

          return (
            <div
              key={health._id}
              className={cn(
                'p-3 bg-white border-4 border-black transition-all',
                'hover:shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer'
              )}
              style={{ transform: `rotate(${index % 2 === 0 ? 0.3 : -0.3}deg)` }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-bold text-sm truncate flex-1 pr-2">
                  {getEventName(health.eventId)}
                </p>
                <span className="text-sm font-black">
                  {checkedIn}/{health.capacity}
                </span>
              </div>
              <div className="h-3 bg-[#FFFDF5] border-2 border-black">
                <div
                  className={cn(
                    'h-full border-r-2 border-black transition-all duration-500',
                    percentage >= 80 ? 'bg-green-400' : percentage >= 50 ? 'bg-[#FFD93D]' : 'bg-[#FF6B6B]'
                  )}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-1 text-xs">
                <span className="text-black/60">{health.checkInRate}% check-in rate</span>
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {health.ticketsSold - checkedIn} pending
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </NeoCard>
  );
};
