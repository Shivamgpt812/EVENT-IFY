import { useState, useRef, useEffect } from 'react';
import { Search, X, Calendar, User, Ticket, MapPin } from 'lucide-react';
import { searchAll, getEvents, formatDate, formatCurrency } from '@/lib/data';
import { cn } from '@/lib/utils';

export const GlobalSearch: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcut: Cmd/Ctrl + K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
        setTimeout(() => inputRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
        setQuery('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const results = query.length > 1 ? searchAll(query) : { events: [], attendees: [], tickets: [] };
  const hasResults = results.events.length > 0 || results.attendees.length > 0 || results.tickets.length > 0;

  return (
    <div ref={containerRef} className="relative z-50">
      {/* Search Trigger */}
      <button
        onClick={() => {
          setIsOpen(true);
          setTimeout(() => inputRef.current?.focus(), 100);
        }}
        className={cn(
          'flex items-center gap-2 px-4 py-2.5 bg-white border-4 border-black',
          'shadow-[4px_4px_0px_#000] hover:shadow-[5px_5px_0px_#000]',
          'hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all',
          'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
          'w-full sm:w-80 lg:w-96'
        )}
      >
        <Search className="w-5 h-5 text-black/60" />
        <span className="text-black/60 text-sm font-medium flex-1 text-left hidden sm:block">
          Search events, attendees, tickets...
        </span>
        <span className="text-black/60 text-sm font-medium flex-1 text-left sm:hidden">
          Search...
        </span>
        <kbd className="hidden lg:flex items-center gap-1 px-2 py-1 bg-[#FFFDF5] border-2 border-black text-xs font-mono font-bold">
          <span>⌘</span><span>K</span>
        </kbd>
      </button>

      {/* Search Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border-4 border-black shadow-[8px_8px_0px_#000] overflow-hidden">
          {/* Search Input */}
          <div className="p-4 border-b-4 border-black bg-[#FFFDF5]">
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-black/60" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events, attendees, tickets..."
                className="flex-1 bg-transparent font-bold text-lg focus:outline-none"
              />
              <button
                onClick={() => {
                  setIsOpen(false);
                  setQuery('');
                }}
                className="p-2 hover:bg-black/10 border-2 border-transparent hover:border-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="max-h-[60vh] overflow-y-auto">
            {query.length > 1 && !hasResults && (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-[#C4B5FD] border-4 border-black mx-auto mb-4 flex items-center justify-center shadow-[4px_4px_0px_#000]">
                  <Search className="w-8 h-8" />
                </div>
                <p className="font-bold text-lg">No results found</p>
                <p className="text-sm text-black/60">Try a different search term</p>
              </div>
            )}

            {/* Events Results */}
            {results.events.length > 0 && (
              <div className="border-b-4 border-black">
                <div className="px-4 py-2 bg-[#FF6B6B] border-b-4 border-black">
                  <p className="font-black uppercase text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Events ({results.events.length})
                  </p>
                </div>
                {results.events.slice(0, 3).map((event) => (
                  <div
                    key={event._id}
                    className="p-4 border-b-2 border-black/10 hover:bg-[#FFFDF5] cursor-pointer transition-colors"
                  >
                    <p className="font-bold">{event.title}</p>
                    <p className="text-sm text-black/60">
                      {formatDate(event.date)} • {event.venue}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Attendees Results */}
            {results.attendees.length > 0 && (
              <div className="border-b-4 border-black">
                <div className="px-4 py-2 bg-[#C4B5FD] border-b-4 border-black">
                  <p className="font-black uppercase text-sm flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Attendees ({results.attendees.length})
                  </p>
                </div>
                {results.attendees.slice(0, 3).map((attendee) => (
                  <div
                    key={attendee._id}
                    className="p-4 border-b-2 border-black/10 hover:bg-[#FFFDF5] cursor-pointer transition-colors flex items-center gap-3"
                  >
                    <div className="w-10 h-10 bg-[#FFD93D] border-4 border-black flex items-center justify-center font-bold">
                      {attendee.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-bold">{attendee.name}</p>
                      <p className="text-sm text-black/60">{attendee.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tickets Results */}
            {results.tickets.length > 0 && (
              <div>
                <div className="px-4 py-2 bg-[#FFD93D] border-b-4 border-black">
                  <p className="font-black uppercase text-sm flex items-center gap-2">
                    <Ticket className="w-4 h-4" />
                    Tickets ({results.tickets.length})
                  </p>
                </div>
                {results.tickets.slice(0, 3).map((ticket) => {
                  const event = getEvents().find(e => e._id === ticket.eventId);
                  return (
                    <div
                      key={ticket._id}
                      className="p-4 border-b-2 border-black/10 hover:bg-[#FFFDF5] cursor-pointer transition-colors"
                    >
                      <p className="font-bold font-mono">{ticket._id}</p>
                      <p className="text-sm text-black/60">
                        {event?.title} • {formatCurrency(ticket.price)}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t-4 border-black bg-[#FFFDF5] flex items-center justify-between text-xs">
            <div className="flex gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-white border-2 border-black font-mono">↑↓</kbd>
                <span className="text-black/60">Navigate</span>
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-white border-2 border-black font-mono">↵</kbd>
                <span className="text-black/60">Select</span>
              </span>
            </div>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border-2 border-black font-mono">ESC</kbd>
              <span className="text-black/60">Close</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
