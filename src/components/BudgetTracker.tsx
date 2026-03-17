import { DollarSign, Building2, Megaphone, Users, Wrench, Utensils, Package } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getBudgets, getEvents, formatCurrency } from '@/lib/data';
import { cn } from '@/lib/utils';

const budgetCategories = [
  { key: 'venue', label: 'Venue', icon: Building2, color: '#FF6B6B' },
  { key: 'marketing', label: 'Marketing', icon: Megaphone, color: '#FFD93D' },
  { key: 'staff', label: 'Staff', icon: Users, color: '#C4B5FD' },
  { key: 'equipment', label: 'Equipment', icon: Wrench, color: '#22C55E' },
  { key: 'catering', label: 'Catering', icon: Utensils, color: '#FB923C' },
  { key: 'miscellaneous', label: 'Misc', icon: Package, color: '#94A3B8' },
];

export const BudgetTracker: React.FC = () => {
  const budgets = getBudgets();
  const events = getEvents();

  // Aggregate all budgets
  const totalBudget = budgets.reduce((acc, budget) => ({
    venue: acc.venue + budget.venue,
    marketing: acc.marketing + budget.marketing,
    staff: acc.staff + budget.staff,
    equipment: acc.equipment + budget.equipment,
    catering: acc.catering + budget.catering,
    miscellaneous: acc.miscellaneous + budget.miscellaneous,
  }), { venue: 0, marketing: 0, staff: 0, equipment: 0, catering: 0, miscellaneous: 0 });

  const grandTotal = Object.values(totalBudget).reduce((sum, val) => sum + val, 0);

  return (
    <NeoCard rotation={-1}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-green-400 border-4 border-black flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
          Budget Tracker
        </h2>
        <NeoBadge variant="secondary" rotation={2}>All Events</NeoBadge>
      </div>

      {/* Total */}
      <div className="p-4 bg-[#FFD93D] border-4 border-black shadow-[4px_4px_0px_#000] mb-4">
        <p className="text-sm font-bold uppercase text-black/60">Total Budget</p>
        <p className="text-3xl font-black">{formatCurrency(grandTotal)}</p>
      </div>

      {/* Categories */}
      <div className="space-y-2">
        {budgetCategories.map((category, index) => {
          const Icon = category.icon;
          const value = totalBudget[category.key as keyof typeof totalBudget];
          const percentage = (value / grandTotal) * 100;

          return (
            <div
              key={category.key}
              className={cn(
                'flex items-center gap-3 p-3 border-4 border-black transition-all',
                'hover:shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5'
              )}
              style={{
                backgroundColor: category.color + '20',
                transform: `rotate(${index % 2 === 0 ? 0.2 : -0.2}deg)`,
              }}
            >
              <div
                className="w-10 h-10 border-4 border-black flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: category.color }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-bold text-sm">{category.label}</p>
                  <p className="font-black text-sm">{formatCurrency(value)}</p>
                </div>
                <div className="h-3 bg-white border-2 border-black">
                  <div
                    className="h-full border-r-2 border-black"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: category.color,
                    }}
                  />
                </div>
                <p className="text-xs text-black/60 mt-0.5">{percentage.toFixed(1)}% of total</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t-4 border-black">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xs uppercase font-bold text-black/60">Events</p>
            <p className="text-2xl font-black">{budgets.length}</p>
          </div>
          <div className="p-3 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xs uppercase font-bold text-black/60">Avg/Event</p>
            <p className="text-lg font-black">{formatCurrency(grandTotal / budgets.length)}</p>
          </div>
        </div>
      </div>
    </NeoCard>
  );
};
