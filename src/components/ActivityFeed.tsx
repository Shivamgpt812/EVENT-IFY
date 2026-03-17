import { Ticket, CheckCircle, Calendar, User, DollarSign, Edit3 } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getActivity } from '@/lib/data';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  ticket: Ticket,
  check: CheckCircle,
  calendar: Calendar,
  user: User,
  dollar: DollarSign,
  edit: Edit3,
};

export const ActivityFeed: React.FC = () => {
  const activities = getActivity();

  return (
    <NeoCard rotation={1}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FF6B6B] border-4 border-black flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </div>
          Live Activity
        </h2>
        <NeoBadge variant="primary" rotation={-2}>Real-time</NeoBadge>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
        {activities.map((activity, index) => {
          const Icon = iconMap[activity.icon] || CheckCircle;
          return (
            <div
              key={activity._id}
              className={cn(
                'flex items-start gap-3 p-3 border-4 border-black transition-all hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer',
                index % 2 === 0 ? 'bg-white' : 'bg-[#FFFDF5]'
              )}
              style={{ transform: `rotate(${index % 2 === 0 ? 0.5 : -0.5}deg)` }}
            >
              <div
                className="w-10 h-10 border-4 border-black flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: activity.color }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm leading-tight">{activity.message}</p>
                <p className="text-xs text-black/60 mt-1 font-medium">{activity.time}</p>
              </div>
              <div
                className="w-3 h-3 border-2 border-black flex-shrink-0"
                style={{ backgroundColor: activity.color }}
              />
            </div>
          );
        })}
      </div>

      {/* Decorative timeline line */}
      <div className="relative mt-4 pt-4 border-t-4 border-black">
        <div className="absolute left-4 top-0 w-1 h-full bg-black -translate-y-4" />
        <p className="text-xs font-bold uppercase text-black/60 text-center">
          Showing last 8 activities
        </p>
      </div>
    </NeoCard>
  );
};
