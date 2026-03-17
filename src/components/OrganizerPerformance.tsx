import { Trophy, Calendar, Ticket, DollarSign, TrendingUp, Star } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getOrganizerStats, formatCurrency } from '@/lib/data';
import { cn } from '@/lib/utils';

export const OrganizerPerformance: React.FC = () => {
  const stats = getOrganizerStats();

  const metrics = [
    {
      id: 'events',
      label: 'Events Created',
      value: stats.eventsCreated,
      icon: Calendar,
      color: '#FF6B6B',
      trend: '+3 this month',
    },
    {
      id: 'tickets',
      label: 'Tickets Sold',
      value: stats.ticketsSold,
      icon: Ticket,
      color: '#FFD93D',
      trend: '+15% vs last month',
    },
    {
      id: 'revenue',
      label: 'Revenue Generated',
      value: formatCurrency(stats.revenueGenerated),
      icon: DollarSign,
      color: '#22C55E',
      trend: '+23% growth',
    },
    {
      id: 'rating',
      label: 'Avg Rating',
      value: stats.avgEventRating.toFixed(1),
      icon: Star,
      color: '#C4B5FD',
      trend: 'Top 5%',
    },
  ];

  return (
    <NeoCard className="overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FFD93D] border-4 border-black flex items-center justify-center">
            <Trophy className="w-5 h-5" />
          </div>
          Your Performance
        </h2>
        <NeoBadge variant="secondary" rotation={-2}>Shivam Gupta</NeoBadge>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.id}
              className={cn(
                'p-4 border-4 border-black transition-all',
                'hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5'
              )}
              style={{
                backgroundColor: metric.color + '20',
                transform: `rotate(${index % 2 === 0 ? 0.3 : -0.3}deg)`,
              }}
            >
              <div
                className="w-10 h-10 border-4 border-black flex items-center justify-center mb-2"
                style={{ backgroundColor: metric.color }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl sm:text-3xl font-black">{metric.value}</p>
              <p className="text-xs font-bold uppercase text-black/60">{metric.label}</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span className="text-xs font-bold text-green-600">{metric.trend}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievement Banner */}
      <div className="mt-4 p-4 bg-[#FFD93D] border-4 border-black shadow-[4px_4px_0px_#000]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center">
            <Trophy className="w-6 h-6 text-[#FFD93D]" />
          </div>
          <div>
            <p className="font-black uppercase">Top Performer!</p>
            <p className="text-sm">You're in the top 5% of event organizers</p>
          </div>
        </div>
      </div>

      {/* Progress to Next Level */}
      <div className="mt-4 pt-4 border-t-4 border-black">
        <div className="flex items-center justify-between mb-2">
          <p className="font-bold uppercase text-sm">Progress to Gold Tier</p>
          <p className="font-black text-sm">75%</p>
        </div>
        <div className="h-4 bg-white border-4 border-black">
          <div className="h-full bg-[#FFD93D] border-r-4 border-black" style={{ width: '75%' }} />
        </div>
        <p className="text-xs text-black/60 mt-1">Create 2 more events to reach Gold!</p>
      </div>
    </NeoCard>
  );
};
