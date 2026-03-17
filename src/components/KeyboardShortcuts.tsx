import { useState, useEffect } from 'react';
import { Keyboard, X, Command } from 'lucide-react';
import { NeoButton } from './ui/NeoButton';
import { keyboardShortcuts } from '@/lib/data';
import { cn } from '@/lib/utils';

export const KeyboardShortcuts: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Show shortcuts on '?' key
      if (e.key === '?' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
        setIsOpen(true);
      }
      // Close on Escape
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Trigger Button - Fixed position */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          'fixed bottom-6 left-6 z-40 w-12 h-12 bg-white border-4 border-black',
          'shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000]',
          'hover:-translate-y-0.5 transition-all duration-200',
          'flex items-center justify-center',
          'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
        )}
        aria-label="Show keyboard shortcuts"
        title="Keyboard shortcuts (Press ?)"
      >
        <Keyboard className="w-5 h-5" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white border-4 border-black shadow-[16px_16px_0px_#000] max-w-md w-full rotate-1"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-[#C4B5FD] border-b-4 border-black px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white border-4 border-black flex items-center justify-center">
                  <Command className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black uppercase">Shortcuts</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-black/10 transition-colors border-2 border-transparent hover:border-black"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-sm text-black/60 mb-4 font-medium">
                Press these keys anywhere to quickly navigate the platform.
              </p>

              <div className="space-y-2">
                {keyboardShortcuts.map((shortcut, index) => (
                  <div
                    key={shortcut.key}
                    className={cn(
                      'flex items-center justify-between p-3 border-4 border-black',
                      index % 2 === 0 ? 'bg-[#FFFDF5]' : 'bg-white'
                    )}
                  >
                    <span className="font-bold">{shortcut.action}</span>
                    <kbd className="px-3 py-1 bg-white border-4 border-black font-mono font-black text-sm shadow-[2px_2px_0px_#000]">
                      {shortcut.key}
                    </kbd>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-[#FFD93D] border-4 border-black">
                <p className="text-sm font-bold">
                  💡 Tip: Press <kbd className="px-2 py-0.5 bg-white border-2 border-black font-mono">?</kbd> anytime to show this panel
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t-4 border-black px-6 py-4 flex justify-end">
              <NeoButton onClick={() => setIsOpen(false)} size="sm">
                Got it!
              </NeoButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
