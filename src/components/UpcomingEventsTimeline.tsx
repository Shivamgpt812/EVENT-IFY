import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getUpcomingEvents } from '@/lib/data';
import { cn } from '@/lib/utils';

export const UpcomingEventsTimeline: React.FC = () => {
  const upcomingEvents = getUpcomingEvents().slice(0, 5);

  return (
    <NeoCard rotation={1}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FFD93D] border-4 border-black flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          Upcoming Timeline
        </h2>
        <NeoBadge variant="secondary" rotation={-2}>
          {upcomingEvents.length} Events
        </NeoBadge>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-black" />

        <div className="space-y-4">
          {upcomingEvents.map((event, index) => {
            const daysUntil = Math.ceil(
              (new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            );

            return (
              <div
                key={event._id}
                className={cn(
                  'relative flex items-start gap-4 pl-2',
                  'group cursor-pointer'
                )}
              >
                {/* Timeline Node */}
                <div
                  className={cn(
                    'relative z-10 w-10 h-10 border-4 border-black flex items-center justify-center flex-shrink-0 transition-all',
                    'group-hover:shadow-[3px_3px_0px_#000] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5',
                    index === 0 ? 'bg-[#FF6B6B]' : index === 1 ? 'bg-[#FFD93D]' : 'bg-[#C4B5FD]'
                  )}
                >
                  <span className="font-black text-sm">{new Date(event.date).getDate()}</span>
                </div>

                {/* Content Card */}
                <div
                  className={cn(
                    'flex-1 p-4 bg-white border-4 border-black transition-all',
                    'group-hover:shadow-[4px_4px_0px_#000] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                  )}
                  style={{ transform: `rotate(${index % 2 === 0 ? 0.3 : -0.3}deg)` }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-black text-sm uppercase truncate flex-1 pr-2">
                      {event.title}
                    </h3>
                    <NeoBadge
                      variant={index === 0 ? 'primary' : 'muted'}
                      className="text-xs"
                    >
                      {daysUntil <= 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                    </NeoBadge>
                  </div>

                  <div className="space-y-1 text-xs">
                    <p className="flex items-center gap-1 text-black/60">
                      <Clock className="w-3 h-3" />
                      {event.time}
                    </p>
                    <p className="flex items-center gap-1 text-black/60 truncate">
                      <MapPin className="w-3 h-3" />
                      {event.venue}
                    </p>
                  </div>

                  <div className="mt-2 pt-2 border-t-2 border-black/10 flex items-center justify-between">
                    <span className="text-xs font-bold text-black/60">{event.category}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {upcomingEvents.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-[#C4B5FD] border-4 border-black mx-auto mb-4 flex items-center justify-center shadow-[6px_6px_0px_#000]">
            <Calendar className="w-8 h-8" />
          </div>
          <p className="font-bold">No upcoming events</p>
          <p className="text-sm text-black/60">Create your first event!</p>
        </div>
      )}
    </NeoCard>
  );
};
