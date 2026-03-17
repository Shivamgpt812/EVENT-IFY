import { Sparkles, TrendingUp, AlertTriangle, Lightbuln, Megaphone, Users } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getInsights } from '@/lib/data';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  'trending-up': TrendingUp,
  'crystal-ball': Lightbuln,
  'dollar': AlertTriangle,
  'megaphone': Megaphone,
  'users': Users,
};

const priorityLabels: Record<string, string> = {
  'high': 'High Priority',
  'medium': 'Medium',
  'low': 'Suggestion',
};

const priorityColors: Record<string, string> = {
  'high': '#FF6B6B',
  'medium': '#FFD93D',
  'low': '#22C55E',
};

export const AIInsights: React.FC = () => {
  const insights = getInsights();

  return (
    <NeoCard className="overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FFD93D] border-4 border-black flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          AI Insights
        </h2>
        <NeoBadge variant="secondary" rotation={-2}>Smart</NeoBadge>
      </div>

      <div className="space-y-3">
        {insights.map((insight, index) => {
          const Icon = iconMap[insight.icon] || Lightbuln;
          const priorityColor = priorityColors[insight.priority];

          return (
            <div
              key={insight._id}
              className={cn(
                'p-4 border-4 border-black transition-all',
                'hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer'
              )}
              style={{
                backgroundColor: insight.color + '20',
                transform: `rotate(${index % 2 === 0 ? 0.3 : -0.3}deg)`,
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 border-4 border-black flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: insight.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-bold">{insight.title}</p>
                    <span
                      className="px-2 py-0.5 text-xs font-bold uppercase border-2 border-black"
                      style={{ backgroundColor: priorityColor }}
                    >
                      {priorityLabels[insight.priority]}
                    </span>
                  </div>
                  <p className="text-sm text-black/80">{insight.message}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Footer */}
      <div className="mt-4 pt-4 border-t-4 border-black">
        <div className="flex items-center gap-3 p-3 bg-[#FFFDF5] border-4 border-black">
          <div className="w-8 h-8 bg-[#FFD93D] border-4 border-black flex items-center justify-center animate-pulse">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="font-bold text-sm">AI is analyzing your data</p>
            <p className="text-xs text-black/60">New insights appear automatically</p>
          </div>
        </div>
      </div>
    </NeoCard>
  );
};
