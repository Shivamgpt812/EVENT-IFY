import { useState } from 'react';
import { Download, QrCode, CheckCircle, XCircle, Clock, Star, Ticket } from 'lucide-react';
import { NeoCard } from '@/components/ui/NeoCard';
import { NeoButton } from '@/components/ui/NeoButton';
import { NeoBadge } from '@/components/ui/NeoBadge';
import { NeoInput } from '@/components/ui/NeoInput';
import { NeoModal } from '@/components/ui/NeoModal';
import { NeoSelect } from '@/components/ui/NeoSelect';
import { getTickets, getEvents, getAttendees, formatDate, formatCurrency, type Ticket as TicketType } from '@/lib/data';
import { cn } from '@/lib/utils';

export const TicketsPage: React.FC = () => {
  const [tickets] = useState<TicketType[]>(getTickets());
  const [searchTerm, setSearchTerm] = useState('');
  const [eventFilter, setEventFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null);

  const events = getEvents();
  const attendees = getAttendees();

  const filteredTickets = tickets.filter(ticket => {
    const attendee = attendees.find(a => a._id === ticket.attendeeId);
    const matchesSearch = ticket._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         attendee?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.qrCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEvent = eventFilter === 'all' || ticket.eventId === eventFilter;
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
    return matchesSearch && matchesEvent && matchesStatus;
  });

  const getEventName = (eventId: string) => {
    const event = events.find(e => e._id === eventId);
    return event?.title || 'Unknown Event';
  };

  const getAttendeeName = (attendeeId: string) => {
    const attendee = attendees.find(a => a._id === attendeeId);
    return attendee?.name || 'Unknown Attendee';
  };

  const getAttendeeInitials = (attendeeId: string) => {
    const attendee = attendees.find(a => a._id === attendeeId);
    return attendee?.name.split(' ').map(n => n[0]).join('') || '??';
  };

  const openQRModal = (ticket: TicketType) => {
    setSelectedTicket(ticket);
    setIsQRModalOpen(true);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Clock className="w-4 h-4" />;
      case 'used':
        return <CheckCircle className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const eventOptions = events.map(e => ({ value: e._id, label: e.title }));
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'used', label: 'Used' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  const totalRevenue = filteredTickets.reduce((sum, t) => sum + t.price, 0);

  return (
    <div className="neo-page p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 relative">
        <div className="flex items-center gap-4 mb-2">
          <h1 className="text-4xl lg:text-5xl font-black uppercase tracking-tight">
            Tickets
          </h1>
          <NeoBadge variant="muted" rotation={2}>{tickets.length}</NeoBadge>
        </div>
        <p className="text-lg font-medium text-black/60">
          Manage and track all event tickets.
        </p>
        <Star className="absolute top-0 right-4 w-8 h-8 text-[#FFD93D] -rotate-12 hidden lg:block" />
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="flex-1 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 max-w-md">
            <NeoInput
              placeholder="Search tickets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-48">
            <NeoSelect
              value={eventFilter}
              onChange={(e) => setEventFilter(e.target.value)}
              options={[{ value: 'all', label: 'All Events' }, ...eventOptions]}
            />
          </div>
          <div className="w-full sm:w-48">
            <NeoSelect
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={statusOptions}
            />
          </div>
        </div>
        <NeoButton variant="secondary">
          <Download className="w-5 h-5 mr-2" />
          Export
        </NeoButton>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <NeoCard hover={false} className="p-4">
          <p className="text-xs uppercase font-bold text-black/60">Total Tickets</p>
          <p className="text-3xl font-black">{filteredTickets.length}</p>
        </NeoCard>
        <NeoCard hover={false} className="p-4">
          <p className="text-xs uppercase font-bold text-black/60">Active</p>
          <p className="text-3xl font-black text-green-600">
            {filteredTickets.filter(t => t.status === 'active').length}
          </p>
        </NeoCard>
        <NeoCard hover={false} className="p-4">
          <p className="text-xs uppercase font-bold text-black/60">Used</p>
          <p className="text-3xl font-black text-blue-600">
            {filteredTickets.filter(t => t.status === 'used').length}
          </p>
        </NeoCard>
        <NeoCard hover={false} className="p-4">
          <p className="text-xs uppercase font-bold text-black/60">Revenue</p>
          <p className="text-2xl font-black">{formatCurrency(totalRevenue)}</p>
        </NeoCard>
      </div>

      {/* Tickets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTickets.map((ticket, index) => (
          <NeoCard 
            key={ticket._id}
            rotation={index % 3 === 0 ? -1 : index % 3 === 1 ? 1 : 0}
            className="relative overflow-hidden"
          >
            {/* Ticket Header */}
            <div className={cn(
              'border-b-4 border-black p-4 -mx-6 -mt-6 mb-4',
              ticket.status === 'active' ? 'bg-[#FFD93D]' : 
              ticket.status === 'used' ? 'bg-[#C4B5FD]' : 'bg-[#FF6B6B]'
            )}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Ticket className="w-5 h-5" />
                  <span className="font-mono font-bold">{ticket._id}</span>
                </div>
                <NeoBadge 
                  variant={ticket.status === 'active' ? 'secondary' : ticket.status === 'used' ? 'muted' : 'primary'}
                  rotation={index % 2 === 0 ? 2 : -2}
                >
                  <span className="flex items-center gap-1">
                    {getStatusIcon(ticket.status)}
                    {ticket.status}
                  </span>
                </NeoBadge>
              </div>
            </div>

            {/* Ticket Content */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#C4B5FD] border-4 border-black flex items-center justify-center font-bold flex-shrink-0">
                  {getAttendeeInitials(ticket.attendeeId)}
                </div>
                <div>
                  <p className="font-bold">{getAttendeeName(ticket.attendeeId)}</p>
                  <p className="text-xs text-black/60 uppercase">Attendee</p>
                </div>
              </div>

              <div className="p-3 bg-[#FFFDF5] border-4 border-black">
                <p className="text-xs uppercase font-bold text-black/60 mb-1">Event</p>
                <p className="font-bold truncate">{getEventName(ticket.eventId)}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-white border-4 border-black">
                  <p className="text-xs uppercase font-bold text-black/60 mb-1">Type</p>
                  <p className="font-bold text-sm">{ticket.ticketType}</p>
                </div>
                <div className="p-3 bg-white border-4 border-black">
                  <p className="text-xs uppercase font-bold text-black/60 mb-1">Price</p>
                  <p className="font-black">{formatCurrency(ticket.price)}</p>
                </div>
              </div>

              <div className="p-3 bg-white border-4 border-black">
                <p className="text-xs uppercase font-bold text-black/60 mb-1">Purchase Date</p>
                <p className="font-bold">{formatDate(ticket.purchaseDate)}</p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-4 border-t-4 border-black flex gap-2">
              <NeoButton 
                variant="secondary" 
                size="sm" 
                className="flex-1"
                onClick={() => openQRModal(ticket)}
              >
                <QrCode className="w-4 h-4 mr-2" />
                View QR
              </NeoButton>
            </div>

            {/* Decorative perforation */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-8 bg-[#FFFDF5] border-4 border-black rounded-r-full" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-8 bg-[#FFFDF5] border-4 border-black rounded-l-full" />
          </NeoCard>
        ))}
      </div>

      {filteredTickets.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-[#C4B5FD] border-4 border-black mx-auto mb-4 flex items-center justify-center shadow-[6px_6px_0px_#000]">
            <Ticket className="w-8 h-8" />
          </div>
          <p className="font-bold text-lg">No tickets found</p>
          <p className="text-black/60">Try adjusting your filters</p>
        </div>
      )}

      {/* QR Code Modal */}
      <NeoModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        title="Ticket QR Code"
        footer={
          <NeoButton variant="muted" onClick={() => setIsQRModalOpen(false)}>
            Close
          </NeoButton>
        }
      >
        {selectedTicket && (
          <div className="text-center py-4">
            <div className="bg-white border-4 border-black p-6 inline-block shadow-[8px_8px_0px_#000] mb-4">
              {/* QR Code Placeholder */}
              <div className="w-48 h-48 bg-[#FFFDF5] border-4 border-black flex items-center justify-center">
                <div className="grid grid-cols-7 gap-0.5 p-4">
                  {Array.from({ length: 49 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        'w-5 h-5',
                        (i % 7 === 0 || i % 7 === 6 || i < 7 || i > 41 || 
                         (i > 14 && i < 20) || (i > 28 && i < 34) ||
                         i === 10 || i === 16 || i === 24 || i === 32 || i === 38) 
                          ? 'bg-black' : 'bg-white'
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="font-mono font-bold text-lg">{selectedTicket.qrCode}</p>
            <p className="font-bold mt-2">{getAttendeeName(selectedTicket.attendeeId)}</p>
            <p className="text-black/60">{getEventName(selectedTicket.eventId)}</p>
            <div className="flex items-center justify-center gap-4 mt-4">
              <NeoBadge 
                variant={selectedTicket.status === 'active' ? 'secondary' : selectedTicket.status === 'used' ? 'muted' : 'primary'}
              >
                {selectedTicket.status}
              </NeoBadge>
              <span className="font-black">{formatCurrency(selectedTicket.price)}</span>
            </div>
          </div>
        )}
      </NeoModal>
    </div>
  );
};
