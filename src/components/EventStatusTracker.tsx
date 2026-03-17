import { Calendar, CheckCircle, XCircle, Play } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getEventStatusCounts } from '@/lib/data';
import { cn } from '@/lib/utils';

export const EventStatusTracker: React.FC = () => {
  const counts = getEventStatusCounts();

  const statuses = [
    {
      id: 'upcoming',
      label: 'Upcoming',
      count: counts.upcoming,
      color: '#FFD93D',
      icon: Calendar,
      bgColor: 'bg-[#FFD93D]',
    },
    {
      id: 'live',
      label: 'Live Now',
      count: counts.live,
      color: '#22C55E',
      icon: Play,
      bgColor: 'bg-green-400',
    },
    {
      id: 'completed',
      label: 'Completed',
      count: counts.completed,
      color: '#C4B5FD',
      icon: CheckCircle,
      bgColor: 'bg-[#C4B5FD]',
    },
    {
      id: 'cancelled',
      label: 'Cancelled',
      count: counts.cancelled,
      color: '#FF6B6B',
      icon: XCircle,
      bgColor: 'bg-[#FF6B6B]',
    },
  ];

  return (
    <NeoCard rotation={1}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FF6B6B] border-4 border-black flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          Event Status
        </h2>
        <NeoBadge variant="secondary" rotation={-2}>Live</NeoBadge>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {statuses.map((status, index) => {
          const Icon = status.icon;
          return (
            <div
              key={status.id}
              className={cn(
                'p-4 border-4 border-black transition-all cursor-pointer',
                'hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5',
                status.bgColor
              )}
              style={{ transform: `rotate(${index % 2 === 0 ? 0.5 : -0.5}deg)` }}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-6 h-6" />
                <span className="text-3xl font-black">{status.count}</span>
              </div>
              <p className="font-bold uppercase text-sm">{status.label}</p>
            </div>
          );
        })}
      </div>

      {/* Summary Bar */}
      <div className="mt-4 pt-4 border-t-4 border-black">
        <div className="flex items-center justify-between">
          <p className="font-bold uppercase text-sm">Total Events</p>
          <p className="text-2xl font-black">
            {counts.upcoming + counts.completed + counts.cancelled}
          </p>
        </div>
        <div className="mt-2 h-4 bg-white border-2 border-black flex">
          {counts.upcoming > 0 && (
            <div
              className="h-full bg-[#FFD93D] border-r-2 border-black"
              style={{ width: `${(counts.upcoming / (counts.upcoming + counts.completed + counts.cancelled)) * 100}%` }}
            />
          )}
          {counts.completed > 0 && (
            <div
              className="h-full bg-[#C4B5FD] border-r-2 border-black"
              style={{ width: `${(counts.completed / (counts.upcoming + counts.completed + counts.cancelled)) * 100}%` }}
            />
          )}
          {counts.cancelled > 0 && (
            <div
              className="h-full bg-[#FF6B6B]"
              style={{ width: `${(counts.cancelled / (counts.upcoming + counts.completed + counts.cancelled)) * 100}%` }}
            />
          )}
        </div>
        <div className="flex gap-3 mt-2 text-xs">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-[#FFD93D] border-2 border-black" />
            Upcoming
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-[#C4B5FD] border-2 border-black" />
            Completed
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-[#FF6B6B] border-2 border-black" />
            Cancelled
          </span>
        </div>
      </div>
    </NeoCard>
  );
};
