import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NeoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export const NeoModal: React.FC<NeoModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}) => {
  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className={cn(
          'bg-white border-4 border-black shadow-[16px_16px_0px_#000] w-full max-h-[90vh] overflow-auto',
          sizes[size]
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#FF6B6B] border-b-4 border-black px-6 py-4 flex items-center justify-between">
          <h3 className="text-xl font-black uppercase tracking-wider">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-black/10 transition-colors border-2 border-transparent hover:border-black"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6">
          {children}
        </div>
        
        {footer && (
          <div className="border-t-4 border-black px-6 py-4 flex gap-3 justify-end">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
