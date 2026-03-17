import { ExternalLink, Heart, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FFFDF5] border-t-4 border-black mt-8">
      {/* Decorative top bar */}
      <div className="flex h-2">
        <div className="flex-1 bg-[#FF6B6B]" />
        <div className="flex-1 bg-[#FFD93D]" />
        <div className="flex-1 bg-[#C4B5FD]" />
        <div className="flex-1 bg-[#FF6B6B]" />
        <div className="flex-1 bg-[#FFD93D]" />
      </div>

      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo & Tagline */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#FF6B6B] border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_#000]">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black uppercase">Eventify</h3>
                <p className="text-sm text-black/60 font-medium">Neo-Brutalist Event Management</p>
              </div>
            </div>

            {/* Center - Decorative Elements */}
            <div className="flex items-center gap-4">
              <Star className="w-6 h-6 text-[#FFD93D] rotate-12" />
              <div className="w-3 h-3 bg-[#FF6B6B] border-2 border-black rotate-45" />
              <Star className="w-5 h-5 text-[#C4B5FD] -rotate-12" />
              <div className="w-3 h-3 bg-[#FFD93D] border-2 border-black" />
              <Star className="w-6 h-6 text-[#FF6B6B] rotate-12" />
            </div>

            {/* Creator Credit */}
            <a
              href="https://shivamweb.in/"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group flex items-center gap-2 px-4 py-2 bg-[#FFD93D] border-4 border-black',
                'shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000]',
                'hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all',
                'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
              )}
            >
              <span className="font-bold uppercase text-sm">Created by</span>
              <span className="font-black uppercase">ShivamWeb</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Bottom Bar */}
          <div className="mt-6 pt-6 border-t-4 border-black flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-black/60 font-medium flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-[#FF6B6B] fill-[#FF6B6B]" /> in Neo-Brutalist Style
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link to="/terms" className="text-sm font-black uppercase hover:text-[#FF6B6B] transition-colors">Terms</Link>
              <Link to="/privacy" className="text-sm font-black uppercase hover:text-[#C4B5FD] transition-colors">Privacy</Link>
              <p className="text-sm text-black/60 font-medium whitespace-nowrap">
                © 2026 Eventify. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
