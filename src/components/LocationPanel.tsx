import { MapPin, Building2, Users, Calendar } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getLocations } from '@/lib/data';
import { cn } from '@/lib/utils';

export const LocationPanel: React.FC = () => {
  const locations = getLocations();

  return (
    <NeoCard rotation={-1}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FF6B6B] border-4 border-black flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          Venues
        </h2>
        <NeoBadge variant="primary" rotation={2}>{locations.length}</NeoBadge>
      </div>

      <div className="space-y-3">
        {locations.map((location, index) => (
          <div
            key={location._id}
            className={cn(
              'flex items-start gap-3 p-3 border-4 border-black transition-all',
              'hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer'
            )}
            style={{
              backgroundColor: location.color + '20',
              transform: `rotate(${index % 2 === 0 ? 0.3 : -0.3}deg)`,
            }}
          >
            <div
              className="w-12 h-12 border-4 border-black flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: location.color }}
            >
              <Building2 className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold truncate">{location.name}</p>
              <p className="text-xs text-black/60 truncate">{location.address}</p>
              <p className="text-xs font-bold text-black/40">{location.city}</p>
              
              <div className="flex items-center gap-3 mt-2">
                <span className="flex items-center gap-1 text-xs">
                  <Users className="w-3 h-3" />
                  <span className="font-bold">{location.capacity}</span>
                </span>
                <span className="flex items-center gap-1 text-xs">
                  <Calendar className="w-3 h-3" />
                  <span className="font-bold">{location.events} events</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t-4 border-black">
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xl font-black">{locations.length}</p>
            <p className="text-xs uppercase font-bold text-black/60">Venues</p>
          </div>
          <div className="p-2 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xl font-black">
              {locations.reduce((sum, l) => sum + l.capacity, 0).toLocaleString()}
            </p>
            <p className="text-xs uppercase font-bold text-black/60">Total Cap</p>
          </div>
          <div className="p-2 bg-[#FFFDF5] border-4 border-black text-center">
            <p className="text-xl font-black">
              {locations.reduce((sum, l) => sum + l.events, 0)}
            </p>
            <p className="text-xs uppercase font-bold text-black/60">Events</p>
          </div>
        </div>
      </div>
    </NeoCard>
  );
};
