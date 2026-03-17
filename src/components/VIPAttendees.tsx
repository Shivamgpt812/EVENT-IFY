import { Crown, Medal, Award } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getVipAttendees, tierColors, formatCurrency } from '@/lib/data';
import { cn } from '@/lib/utils';

const rankIcons = [Crown, Medal, Award];
const rankColors = ['#FFD93D', '#C0C0C0', '#CD7F32'];

export const VIPAttendees: React.FC = () => {
  const vipAttendees = getVipAttendees();

  return (
    <NeoCard rotation={2}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <Crown className="w-6 h-6 text-[#FFD93D]" />
          Top Attendees
        </h2>
        <NeoBadge variant="secondary" rotation={-1}>VIP</NeoBadge>
      </div>

      <div className="space-y-3">
        {vipAttendees.map((attendee, index) => {
          const RankIcon = rankIcons[index] || Medal;
          const rankColor = rankColors[index] || '#C4B5FD';
          const tierColor = tierColors[attendee.tier];

          return (
            <div
              key={attendee._id}
              className={cn(
                'flex items-center gap-3 p-3 border-4 border-black hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer',
                index === 0 ? 'bg-[#FFD93D]/20' : 'bg-white'
              )}
              style={{ transform: `rotate(${index % 2 === 0 ? 0.5 : -0.5}deg)` }}
            >
              {/* Rank */}
              <div
                className="w-10 h-10 border-4 border-black flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: rankColor }}
              >
                <RankIcon className="w-5 h-5" />
              </div>

              {/* Avatar */}
              <div
                className="w-12 h-12 border-4 border-black flex items-center justify-center font-black text-lg flex-shrink-0"
                style={{ backgroundColor: tierColor }}
              >
                {attendee.avatar}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-bold truncate">{attendee.name}</p>
                <p className="text-xs text-black/60">
                  {attendee.eventsAttended} events attended
                </p>
              </div>

              {/* Stats */}
              <div className="text-right">
                <p className="font-black text-sm">{formatCurrency(attendee.totalSpent)}</p>
                <span
                  className="text-xs font-bold uppercase px-2 py-0.5 border-2 border-black"
                  style={{ backgroundColor: tierColor }}
                >
                  {attendee.tier}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t-4 border-black">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xs uppercase font-bold text-black/60">Total VIPs</p>
            <p className="text-2xl font-black">{vipAttendees.length}</p>
          </div>
          <div className="p-3 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xs uppercase font-bold text-black/60">Total Spent</p>
            <p className="text-lg font-black">
              {formatCurrency(vipAttendees.reduce((sum, a) => sum + a.totalSpent, 0))}
            </p>
          </div>
        </div>
      </div>
    </NeoCard>
  );
};
