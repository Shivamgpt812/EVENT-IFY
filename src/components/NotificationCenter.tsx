import { useState, useRef, useEffect } from 'react';
import { Bell, X, Check, Ticket, User, Edit3, Users, DollarSign, CheckCircle } from 'lucide-react';
import { getNotifications } from '@/lib/data';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  ticket: Ticket,
  user: User,
  edit: Edit3,
  users: Users,
  dollar: DollarSign,
  check: CheckCircle,
};

export const NotificationCenter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(getNotifications());
  const containerRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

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

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'relative p-3 bg-white border-4 border-black',
          'shadow-[4px_4px_0px_#000] hover:shadow-[5px_5px_0px_#000]',
          'hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all',
          'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
        )}
        aria-label={`Notifications (${unreadCount} unread)`}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#FF6B6B] border-4 border-black flex items-center justify-center text-xs font-black animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 sm:w-96 bg-white border-4 border-black shadow-[8px_8px_0px_#000] overflow-hidden z-50">
          {/* Header */}
          <div className="p-4 border-b-4 border-black bg-[#FFD93D] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              <h3 className="font-black uppercase">Notifications</h3>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 bg-white border-2 border-black text-xs font-bold">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="flex gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="p-2 hover:bg-black/10 border-2 border-transparent hover:border-black transition-all"
                  title="Mark all as read"
                >
                  <Check className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-black/10 border-2 border-transparent hover:border-black transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-[400px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-[#C4B5FD] border-4 border-black mx-auto mb-4 flex items-center justify-center shadow-[4px_4px_0px_#000]">
                  <Bell className="w-8 h-8" />
                </div>
                <p className="font-bold">No notifications</p>
                <p className="text-sm text-black/60">You're all caught up!</p>
              </div>
            ) : (
              notifications.map((notification, index) => {
                const Icon = iconMap[notification.icon] || Bell;
                return (
                  <div
                    key={notification._id}
                    onClick={() => markAsRead(notification._id)}
                    className={cn(
                      'p-4 border-b-2 border-black/10 cursor-pointer transition-all hover:bg-[#FFFDF5]',
                      !notification.read && 'bg-[#FFFDF5]',
                      index % 2 === 0 ? 'rotate-0' : 'rotate-0'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 border-4 border-black flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: notification.color }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-bold text-sm">{notification.title}</p>
                          {!notification.read && (
                            <span className="w-2 h-2 bg-[#FF6B6B] border-2 border-black flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-black/80">{notification.message}</p>
                        <p className="text-xs text-black/50 mt-1">{notification.time}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t-4 border-black bg-[#FFFDF5]">
            <button className="w-full py-2 text-sm font-bold uppercase text-black/60 hover:text-black transition-colors">
              View All Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
