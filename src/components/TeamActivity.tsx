import { Users, UserPlus, FileText, Edit, CheckCircle } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getTeamActivity } from '@/lib/data';
import { cn } from '@/lib/utils';

const actionIcons: Record<string, React.ElementType> = {
  'added': UserPlus,
  'updated': Edit,
  'generated': FileText,
  'checked in': CheckCircle,
  'created': UserPlus,
};

export const TeamActivityPanel: React.FC = () => {
  const activities = getTeamActivity();

  return (
    <NeoCard rotation={2}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#C4B5FD] border-4 border-black flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          Team Activity
        </h2>
        <NeoBadge variant="muted" rotation={-2}>{activities.length}</NeoBadge>
      </div>

      <div className="space-y-3">
        {activities.map((activity, index) => {
          const actionKey = activity.action.split(' ')[0].toLowerCase();
          const Icon = actionIcons[actionKey] || Edit;

          return (
            <div
              key={activity._id}
              className={cn(
                'flex items-start gap-3 p-3 border-4 border-black transition-all',
                'hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer',
                index % 2 === 0 ? 'bg-white' : 'bg-[#FFFDF5]'
              )}
              style={{ transform: `rotate(${index % 2 === 0 ? 0.3 : -0.3}deg)` }}
            >
              {/* Avatar */}
              <div
                className="w-10 h-10 border-4 border-black flex items-center justify-center font-bold flex-shrink-0"
                style={{ backgroundColor: activity.color }}
              >
                {activity.avatar}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm">
                  <span className="text-black">{activity.user}</span>
                  {' '}<span className="text-black/70">{activity.action}</span>
                </p>
                <p className="text-xs text-black/60 truncate">{activity.target}</p>
                <p className="text-xs text-black/40 mt-1">{activity.time}</p>
              </div>

              {/* Action Icon */}
              <div className="w-8 h-8 bg-white border-4 border-black flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t-4 border-black">
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xl font-black">{activities.length}</p>
            <p className="text-xs uppercase font-bold text-black/60">Actions</p>
          </div>
          <div className="p-2 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xl font-black">5</p>
            <p className="text-xs uppercase font-bold text-black/60">Team</p>
          </div>
          <div className="p-2 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xl font-black">Today</p>
            <p className="text-xs uppercase font-bold text-black/60">Period</p>
          </div>
        </div>
      </div>
    </NeoCard>
  );
};
