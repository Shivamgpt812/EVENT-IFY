import { Star, Zap, Square, Triangle, Circle, Hexagon } from 'lucide-react';
import { cn } from '@/lib/utils';

export const FloatingDecorations: React.FC = () => {
  const decorations = [
    // Stars
    { type: 'star', x: '5%', y: '15%', size: 'w-6 h-6', color: 'text-[#FFD93D]', rotate: 'rotate-12', delay: '0s' },
    { type: 'star', x: '92%', y: '25%', size: 'w-5 h-5', color: 'text-[#FF6B6B]', rotate: '-rotate-12', delay: '0.5s' },
    { type: 'star', x: '8%', y: '60%', size: 'w-4 h-4', color: 'text-[#C4B5FD]', rotate: 'rotate-45', delay: '1s' },
    { type: 'star', x: '95%', y: '70%', size: 'w-6 h-6', color: 'text-[#FFD93D]', rotate: '-rotate-20', delay: '1.5s' },
    { type: 'star', x: '3%', y: '85%', size: 'w-5 h-5', color: 'text-[#FF6B6B]', rotate: 'rotate-30', delay: '2s' },
    
    // Geometric shapes (CSS-based)
    { type: 'square', x: '15%', y: '8%', size: 'w-4 h-4', color: 'bg-[#C4B5FD]', rotate: 'rotate-45', delay: '0.3s' },
    { type: 'square', x: '88%', y: '45%', size: 'w-3 h-3', color: 'bg-[#FFD93D]', rotate: 'rotate-12', delay: '0.8s' },
    { type: 'square', x: '12%', y: '40%', size: 'w-5 h-5', color: 'bg-[#FF6B6B]', rotate: '-rotate-15', delay: '1.3s' },
    
    // Circles
    { type: 'circle', x: '25%', y: '92%', size: 'w-4 h-4', color: 'bg-[#FFD93D]', rotate: '', delay: '0.6s' },
    { type: 'circle', x: '75%', y: '12%', size: 'w-3 h-3', color: 'bg-[#C4B5FD]', rotate: '', delay: '1.1s' },
    
    // Triangles (using borders)
    { type: 'triangle', x: '85%', y: '88%', size: 'w-0 h-0', color: 'border-b-[#FF6B6B]', rotate: 'rotate-12', delay: '0.9s' },
    { type: 'triangle', x: '20%', y: '30%', size: 'w-0 h-0', color: 'border-b-[#FFD93D]', rotate: '-rotate-20', delay: '1.4s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {decorations.map((dec, index) => {
        if (dec.type === 'star') {
          return (
            <Star
              key={index}
              className={cn(
                'absolute animate-pulse',
                dec.size,
                dec.color,
                dec.rotate
              )}
              style={{
                left: dec.x,
                top: dec.y,
                animationDelay: dec.delay,
                animationDuration: '3s',
              }}
              fill="currentColor"
            />
          );
        }

        if (dec.type === 'square') {
          return (
            <div
              key={index}
              className={cn(
                'absolute border-4 border-black animate-bounce-slight',
                dec.size,
                dec.color,
                dec.rotate
              )}
              style={{
                left: dec.x,
                top: dec.y,
                animationDelay: dec.delay,
                animationDuration: '4s',
              }}
            />
          );
        }

        if (dec.type === 'circle') {
          return (
            <div
              key={index}
              className={cn(
                'absolute border-4 border-black rounded-full animate-pulse',
                dec.size,
                dec.color
              )}
              style={{
                left: dec.x,
                top: dec.y,
                animationDelay: dec.delay,
                animationDuration: '3.5s',
              }}
            />
          );
        }

        if (dec.type === 'triangle') {
          return (
            <div
              key={index}
              className={cn(
                'absolute animate-bounce-slight',
                'border-l-[10px] border-r-[10px] border-b-[20px] border-l-transparent border-r-transparent',
                dec.color,
                dec.rotate
              )}
              style={{
                left: dec.x,
                top: dec.y,
                animationDelay: dec.delay,
                animationDuration: '4.5s',
              }}
            />
          );
        }

        return null;
      })}

      {/* Additional decorative elements */}
      <div 
        className="absolute top-[20%] right-[5%] w-8 h-1 bg-black rotate-45"
        style={{ animation: 'wiggle 2s ease-in-out infinite' }}
      />
      <div 
        className="absolute bottom-[30%] left-[8%] w-6 h-1 bg-black -rotate-12"
        style={{ animation: 'wiggle 2.5s ease-in-out infinite' }}
      />
      <div 
        className="absolute top-[50%] right-[3%] w-4 h-4 border-4 border-black rounded-full"
        style={{ animation: 'pulse 2s ease-in-out infinite' }}
      />
    </div>
  );
};
