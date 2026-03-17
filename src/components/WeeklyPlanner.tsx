import { Calendar, Clock, Star } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getPlanner, getEvents } from '@/lib/data';
import { cn } from '@/lib/utils';

export const WeeklyPlanner: React.FC = () => {
  const planner = getPlanner();
  const events = getEvents();

  const getEventName = (eventId: string | null) => {
    if (!eventId) return null;
    const event = events.find(e => e._id === eventId);
    return event?.title;
  };

  const getDayColor = (index: number) => {
    const colors = ['#FF6B6B', '#FFD93D', '#C4B5FD', '#22C55E', '#FB923C'];
    return colors[index % colors.length];
  };

  return (
    <NeoCard rotation={2}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#C4B5FD] border-4 border-black flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          Weekly Planner
        </h2>
        <NeoBadge variant="muted" rotation={-2}>This Week</NeoBadge>
      </div>

      <div className="space-y-3">
        {planner.map((day, dayIndex) => {
          const dayColor = getDayColor(dayIndex);
          const isToday = new Date().toDateString() === new Date(day.date).toDateString();

          return (
            <div
              key={day._id}
              className={cn(
                'border-4 border-black transition-all',
                isToday && 'ring-4 ring-[#FFD93D] ring-offset-2'
              )}
            >
              {/* Day Header */}
              <div
                className="p-2 border-b-4 border-black flex items-center justify-between"
                style={{ backgroundColor: dayColor }}
              >
                <div className="flex items-center gap-2">
                  <span className="font-black uppercase text-sm">{day.day}</span>
                  {isToday && (
                    <span className="px-2 py-0.5 bg-white border-2 border-black text-xs font-bold">
                      TODAY
                    </span>
                  )}
                </div>
                <span className="text-xs font-bold">{day.date}</span>
              </div>

              {/* Tasks */}
              <div className="p-2 space-y-2 bg-white">
                {day.tasks.map((task, taskIndex) => {
                  const eventName = getEventName(task.eventId);

                  return (
                    <div
                      key={taskIndex}
                      className={cn(
                        'flex items-center gap-2 p-2 border-4 border-black transition-all',
                        'hover:shadow-[2px_2px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer',
                        task.highlight ? 'bg-[#FFD93D]' : 'bg-[#FFFDF5]'
                      )}
                      style={{ transform: `rotate(${taskIndex % 2 === 0 ? 0.3 : -0.3}deg)` }}
                    >
                      <div className="w-8 h-8 bg-white border-4 border-black flex items-center justify-center flex-shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate">{task.title}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-black/60">{task.time}</span>
                          {eventName && (
                            <span className="text-xs font-bold text-[#FF6B6B]">• {eventName}</span>
                          )}
                        </div>
                      </div>
                      {task.highlight && (
                        <Star className="w-4 h-4 text-[#FF6B6B] fill-[#FF6B6B]" />
                      )}
                    </div>
                  );
                })}

                {day.tasks.length === 0 && (
                  <div className="p-4 text-center border-4 border-dashed border-black/20">
                    <p className="text-sm text-black/40 font-medium">No tasks scheduled</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </NeoCard>
  );
};
