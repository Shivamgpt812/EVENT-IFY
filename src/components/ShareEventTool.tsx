import { useState } from 'react';
import { Share2, Link, Twitter, Linkedin, Mail, Check, Copy } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoButton } from './ui/NeoButton';
import { NeoBadge } from './ui/NeoBadge';
import { cn } from '@/lib/utils';

interface ShareOption {
  id: string;
  label: string;
  icon: React.ElementType;
  color: string;
  action: () => void;
}

export const ShareEventTool: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const eventUrl = 'https://eventify.app/e/tech-innovation-summit-2026';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(eventUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions: ShareOption[] = [
    {
      id: 'twitter',
      label: 'Twitter',
      icon: Twitter,
      color: '#1DA1F2',
      action: () => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(eventUrl)}&text=Check out this amazing event!`, '_blank'),
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      icon: Linkedin,
      color: '#0A66C2',
      action: () => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(eventUrl)}`, '_blank'),
    },
    {
      id: 'email',
      label: 'Email',
      icon: Mail,
      color: '#EA4335',
      action: () => window.open(`mailto:?subject=Check out this event!&body=${encodeURIComponent(eventUrl)}`, '_blank'),
    },
  ];

  return (
    <NeoCard rotation={1}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FFD93D] border-4 border-black flex items-center justify-center">
            <Share2 className="w-5 h-5" />
          </div>
          Share Event
        </h2>
        <NeoBadge variant="secondary" rotation={-2}>Quick</NeoBadge>
      </div>

      {/* Link Copy */}
      <div className="mb-4">
        <p className="text-xs font-bold uppercase text-black/60 mb-2">Event Link</p>
        <div className="flex gap-2">
          <div className="flex-1 px-3 py-2 bg-[#FFFDF5] border-4 border-black font-mono text-sm truncate">
            {eventUrl}
          </div>
          <button
            onClick={handleCopyLink}
            className={cn(
              'px-4 py-2 border-4 border-black transition-all',
              'shadow-[4px_4px_0px_#000] hover:shadow-[5px_5px_0px_#000]',
              'hover:-translate-x-0.5 hover:-translate-y-0.5',
              'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
              copied ? 'bg-green-400' : 'bg-white'
            )}
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
        {copied && (
          <p className="text-xs font-bold text-green-600 mt-1">Link copied to clipboard!</p>
        )}
      </div>

      {/* Share Buttons */}
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase text-black/60 mb-2">Share On</p>
        {shareOptions.map((option) => {
          const Icon = option.icon;
          return (
            <button
              key={option.id}
              onClick={option.action}
              className={cn(
                'w-full flex items-center gap-3 p-3 border-4 border-black transition-all',
                'hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5',
                'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
              )}
              style={{ backgroundColor: option.color + '20' }}
            >
              <div
                className="w-10 h-10 border-4 border-black flex items-center justify-center"
                style={{ backgroundColor: option.color }}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold">{option.label}</span>
            </button>
          );
        })}
      </div>

      {/* QR Code Hint */}
      <div className="mt-4 p-3 bg-[#FFFDF5] border-4 border-black">
        <p className="text-xs font-bold text-center">
          💡 Tip: Use the QR Scanner for quick ticket validation at the venue!
        </p>
      </div>
    </NeoCard>
  );
};
