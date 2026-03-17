import eventsData from '@/data/events.json';
import attendeesData from '@/data/attendees.json';
import ticketsData from '@/data/tickets.json';
import usersData from '@/data/users.json';
import analyticsData from '@/data/analytics.json';
import activityData from '@/data/activity.json';
import tasksData from '@/data/tasks.json';
import vipAttendeesData from '@/data/vipAttendees.json';
import eventHealthData from '@/data/eventHealth.json';
import notificationsData from '@/data/notifications.json';
import teamActivityData from '@/data/teamActivity.json';
import insightsData from '@/data/insights.json';
import budgetData from '@/data/budget.json';
import plannerData from '@/data/planner.json';
import locationsData from '@/data/locations.json';
import popularityData from '@/data/popularity.json';

// Types
export interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  capacity: number;
  ticketPrice: number;
  category: string;
  organizer: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  image: string;
}

export interface Attendee {
  _id: string;
  name: string;
  email: string;
  ticketId: string;
  eventId: string;
  checkInStatus: boolean;
  registrationDate: string;
}

export interface Ticket {
  _id: string;
  eventId: string;
  attendeeId: string;
  ticketType: string;
  price: number;
  qrCode: string;
  purchaseDate: string;
  status: 'active' | 'used' | 'cancelled';
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'Organizer' | 'Staff' | 'Volunteer';
  avatar: string;
  department: string;
  joinDate: string;
  status: 'active' | 'inactive';
  permissions: string[];
}

export interface Analytics {
  month: string;
  ticketsSold: number;
  revenue: number;
  attendance: number;
}

export interface Activity {
  _id: string;
  type: 'ticket' | 'checkin' | 'event' | 'team' | 'revenue';
  message: string;
  time: string;
  icon: string;
  color: string;
}

export interface Task {
  _id: string;
  title: string;
  status: 'todo' | 'in-progress' | 'done';
  eventId: string;
  priority: 'low' | 'medium' | 'high';
}

export interface VipAttendee {
  _id: string;
  name: string;
  avatar: string;
  eventsAttended: number;
  totalSpent: number;
  tier: 'gold' | 'silver' | 'bronze';
}

export interface EventHealth {
  _id: string;
  eventId: string;
  score: number;
  ticketsSold: number;
  capacity: number;
  checkInRate: number;
  revenue: number;
}

export interface Notification {
  _id: string;
  type: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: string;
  color: string;
}

export interface TeamActivity {
  _id: string;
  user: string;
  avatar: string;
  action: string;
  target: string;
  time: string;
  color: string;
}

export interface Insight {
  _id: string;
  type: string;
  icon: string;
  title: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
  color: string;
}

export interface Budget {
  _id: string;
  eventId: string;
  venue: number;
  marketing: number;
  staff: number;
  equipment: number;
  catering: number;
  miscellaneous: number;
}

export interface PlannerTask {
  title: string;
  time: string;
  eventId: string | null;
  highlight?: boolean;
}

export interface Planner {
  _id: string;
  day: string;
  date: string;
  tasks: PlannerTask[];
}

export interface Location {
  _id: string;
  name: string;
  address: string;
  city: string;
  capacity: number;
  events: number;
  color: string;
}

export interface Popularity {
  _id: string;
  eventId: string;
  score: number;
  fireCount: number;
  trend: 'up' | 'down' | 'stable';
}

// Data getters
export const getEvents = (): Event[] => eventsData as Event[];

export const getEventById = (id: string): Event | undefined => {
  return (eventsData as Event[]).find(e => e._id === id);
};

export const getAttendees = (): Attendee[] => attendeesData as Attendee[];

export const getAttendeesByEvent = (eventId: string): Attendee[] => {
  return (attendeesData as Attendee[]).filter(a => a.eventId === eventId);
};

export const getTickets = (): Ticket[] => ticketsData as Ticket[];

export const getTicketsByEvent = (eventId: string): Ticket[] => {
  return (ticketsData as Ticket[]).filter(t => t.eventId === eventId);
};

export const getUsers = (): User[] => usersData as User[];

export const getAnalytics = (): Analytics[] => analyticsData as Analytics[];

export const getActivity = (): Activity[] => activityData as Activity[];

export const getTasks = (): Task[] => tasksData as Task[];

export const getVipAttendees = (): VipAttendee[] => vipAttendeesData as VipAttendee[];

export const getEventHealth = (): EventHealth[] => eventHealthData as EventHealth[];

export const getEventHealthById = (eventId: string): EventHealth | undefined => {
  return (eventHealthData as EventHealth[]).find(h => h.eventId === eventId);
};

export const getNotifications = (): Notification[] => notificationsData as Notification[];

export const getTeamActivity = (): TeamActivity[] => teamActivityData as TeamActivity[];

export const getInsights = (): Insight[] => insightsData as Insight[];

export const getBudgets = (): Budget[] => budgetData as Budget[];

export const getBudgetByEventId = (eventId: string): Budget | undefined => {
  return (budgetData as Budget[]).find(b => b.eventId === eventId);
};

export const getPlanner = (): Planner[] => plannerData as Planner[];

export const getLocations = (): Location[] => locationsData as Location[];

export const getPopularity = (): Popularity[] => popularityData as Popularity[];

export const getPopularityByEventId = (eventId: string): Popularity | undefined => {
  return (popularityData as Popularity[]).find(p => p.eventId === eventId);
};

// Statistics
export const getDashboardStats = () => {
  const events = getEvents();
  const attendees = getAttendees();
  const tickets = getTickets();

  const totalRevenue = tickets.reduce((sum, t) => sum + t.price, 0);
  const ticketsSold = tickets.filter(t => t.status === 'used' || t.status === 'active').length;

  return {
    totalEvents: events.length,
    totalAttendees: attendees.length,
    ticketsSold,
    totalRevenue,
  };
};

// Organizer performance stats
export const getOrganizerStats = () => {
  const events = getEvents();
  const tickets = getTickets();
  const totalRevenue = tickets.reduce((sum, t) => sum + t.price, 0);

  return {
    eventsCreated: events.length,
    ticketsSold: tickets.filter(t => t.status === 'used' || t.status === 'active').length,
    revenueGenerated: totalRevenue,
    avgEventRating: 4.7,
  };
};

// Event status counts
export const getEventStatusCounts = () => {
  const events = getEvents();
  return {
    upcoming: events.filter(e => e.status === 'upcoming').length,
    completed: events.filter(e => e.status === 'completed').length,
    cancelled: events.filter(e => e.status === 'cancelled').length,
    live: events.filter(e => {
      const eventDate = new Date(e.date);
      const today = new Date();
      return eventDate.toDateString() === today.toDateString();
    }).length,
  };
};

// Revenue by event for donut chart
export const getRevenueByEvent = () => {
  const events = getEvents();
  const tickets = getTickets();

  return events.map(event => {
    const eventTickets = tickets.filter(t => t.eventId === event._id);
    const revenue = eventTickets.reduce((sum, t) => sum + t.price, 0);
    return {
      label: event.title,
      value: revenue,
      color: categoryColors[event.category] || '#FF6B6B',
    };
  }).filter(e => e.value > 0).slice(0, 6);
};

// Get upcoming events sorted by date
export const getUpcomingEvents = () => {
  return getEvents()
    .filter(e => e.status === 'upcoming')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

// Calculate event health score
export const calculateHealthScore = (eventId: string): number => {
  const health = getEventHealthById(eventId);
  if (!health) return 0;
  return health.score;
};

// Search functionality
export const searchAll = (query: string) => {
  const lowerQuery = query.toLowerCase();
  const events = getEvents().filter(e =>
    e.title.toLowerCase().includes(lowerQuery) ||
    e.venue.toLowerCase().includes(lowerQuery) ||
    e.category.toLowerCase().includes(lowerQuery)
  );
  const attendees = getAttendees().filter(a =>
    a.name.toLowerCase().includes(lowerQuery) ||
    a.email.toLowerCase().includes(lowerQuery)
  );
  const tickets = getTickets().filter(t =>
    t._id.toLowerCase().includes(lowerQuery) ||
    t.ticketType.toLowerCase().includes(lowerQuery)
  );

  return { events, attendees, tickets };
};

// Category colors for charts
export const categoryColors: Record<string, string> = {
  'Technology': '#FF6B6B',
  'Music': '#FFD93D',
  'Business': '#C4B5FD',
  'Art': '#FF6B6B',
  'Food': '#FFD93D',
  'Wellness': '#C4B5FD',
  'Film': '#FF6B6B',
  'Gaming': '#FFD93D',
  'Fashion': '#C4B5FD',
  'Entertainment': '#FF6B6B',
};

// Tier colors for VIP attendees
export const tierColors: Record<string, string> = {
  'gold': '#FFD93D',
  'silver': '#C0C0C0',
  'bronze': '#CD7F32',
};

// Priority colors
export const priorityColors: Record<string, string> = {
  'high': '#FF6B6B',
  'medium': '#FFD93D',
  'low': '#22C55E',
};

// Helper functions
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const getEventStatusColor = (status: string): string => {
  switch (status) {
    case 'upcoming':
      return 'bg-[#FFD93D]';
    case 'completed':
      return 'bg-[#C4B5FD]';
    case 'cancelled':
      return 'bg-[#FF6B6B]';
    default:
      return 'bg-gray-200';
  }
};

// Get health score color
export const getHealthScoreColor = (score: number): string => {
  if (score >= 90) return '#22C55E';
  if (score >= 75) return '#FFD93D';
  if (score >= 60) return '#FB923C';
  return '#EF4444';
};

// Keyboard shortcuts
export const keyboardShortcuts = [
  { key: 'N', action: 'Create Event' },
  { key: 'A', action: 'Add Attendee' },
  { key: 'T', action: 'View Tickets' },
  { key: 'R', action: 'Generate Report' },
  { key: 'C', action: 'Open Calendar' },
  { key: 'S', action: 'Open Settings' },
  { key: '?', action: 'Show Shortcuts' },
];
