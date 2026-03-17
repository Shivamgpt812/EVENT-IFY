import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Users,
  Ticket,
  BarChart3,
  CalendarDays,
  UserCog,
  Settings,
  Star,
  Zap,
  Crown,
  LogOut,
  LogIn,
  ChevronDown,
  User as UserIcon,
  Banknote
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/events', icon: Calendar, label: 'Events' },
  { path: '/attendees', icon: Users, label: 'Attendees' },
  { path: '/tickets', icon: Ticket, label: 'Tickets' },
  { path: '/finance', icon: Banknote, label: 'Finance' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/calendar', icon: CalendarDays, label: 'Calendar' },
  { path: '/team', icon: UserCog, label: 'Team' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { isLoggedIn, user, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 h-screen w-64 sm:w-72 bg-[#FFFDF5] border-r-4 border-black z-50',
          'flex flex-col overflow-y-auto',
          'transition-transform duration-300 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div className="p-4 sm:p-6 border-b-4 border-black relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#FF6B6B] border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_#000]">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-none">
                EVENT
              </h1>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-none text-[#FF6B6B]">
                IFY
              </h1>
            </div>
          </div>
          <Star className="absolute top-3 right-3 sm:top-4 sm:right-4 w-4 h-4 sm:w-5 sm:h-5 text-[#FFD93D] rotate-12" />
        </div>

        {/* User Profile Section (Top Left Focus) */}
        <div className="p-4 border-b-4 border-black bg-[#FFFDF5] z-50 relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className={cn(
              "w-full flex items-center gap-3 p-3 bg-white border-4 border-black shadow-[4px_4px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all",
              profileOpen && "bg-[#FFD93D]"
            )}
          >
            {isLoggedIn && user ? (
              <>
                <div className="w-10 h-10 bg-[#FF6B6B] border-4 border-black flex items-center justify-center font-black text-lg relative shrink-0">
                  {user.name.split(' ').map(n => n[0]).join('')}
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#FFD93D] border-2 border-black flex items-center justify-center">
                    <Crown className="w-2.5 h-2.5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <p className="font-black text-sm truncate uppercase">{user.name}</p>
                  <p className="text-[10px] text-black/60 uppercase font-black">{user.role}</p>
                </div>
              </>
            ) : (
              <>
                <div className="w-10 h-10 bg-gray-200 border-4 border-black flex items-center justify-center shrink-0">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <p className="font-black text-sm uppercase">Guest User</p>
                  <p className="text-[10px] text-black/60 uppercase font-black">Not Logged In</p>
                </div>
              </>
            )}
            <ChevronDown className={cn("w-5 h-5 transition-transform", profileOpen && "rotate-180")} />
          </button>

          {/* Profile Dropdown */}
          {profileOpen && (
            <div className="absolute left-4 right-4 top-[calc(100%-8px)] bg-white border-4 border-black shadow-[8px_8px_0px_#000] z-[60] py-2 animate-in slide-in-from-top-2 duration-100">
              {isLoggedIn ? (
                <>
                  <button
                    onClick={() => { navigate('/settings'); setProfileOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[#C4B5FD] transition-colors font-bold uppercase text-xs"
                  >
                    <Settings className="w-4 h-4" /> Profile Settings
                  </button>
                  <button
                    onClick={() => { navigate('/settings'); setProfileOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[#FFD93D] transition-colors font-bold uppercase text-xs"
                  >
                    <UserCog className="w-4 h-4" /> Account Security
                  </button>
                  <div className="h-1 border-t-4 border-black my-1" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[#FF6B6B] transition-colors font-bold uppercase text-xs text-red-600"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => { navigate('/login'); setProfileOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[#FF6B6B] transition-colors font-bold uppercase text-xs"
                  >
                    <LogIn className="w-4 h-4" /> Login
                  </button>
                  <button
                    onClick={() => { navigate('/settings'); setProfileOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[#FFD93D] transition-colors font-bold uppercase text-xs"
                  >
                    <Settings className="w-4 h-4" /> Platform Settings
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 sm:p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => onClose()}
              className={({ isActive }: { isActive: boolean }) =>
                cn(
                  'flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 border-4 font-bold uppercase tracking-wider text-sm transition-all duration-100',
                  isActive
                    ? 'bg-[#FF6B6B] border-black shadow-[4px_4px_0px_#000] -translate-x-1 -translate-y-1'
                    : 'border-transparent hover:border-black hover:shadow-[4px_4px_0px_#000] hover:-translate-x-1 hover:-translate-y-1'
                )
              }
            >
              <item.icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Decorative elements */}
        <div className="p-3 sm:p-4 border-t-4 border-black relative">
          <div className="bg-[#FFD93D] border-4 border-black p-3 sm:p-4 shadow-[6px_6px_0px_#000] rotate-1">
            <p className="font-bold text-xs sm:text-sm uppercase">Pro Tip</p>
            <p className="text-xs mt-1">Press ? for keyboard shortcuts!</p>
          </div>
          <Star className="absolute -top-2 right-4 sm:-top-3 sm:right-6 w-5 h-5 sm:w-6 sm:h-6 text-[#FF6B6B] -rotate-12" />
        </div>

        {/* Version Info */}
        <div className="p-3 border-t-4 border-black">
          <div className="flex items-center justify-between text-xs text-black/60">
            <span className="font-bold">v2.0.0</span>
            <span className="font-medium">Neo-Brutalist</span>
          </div>
        </div>
      </aside>
    </>
  );
};

