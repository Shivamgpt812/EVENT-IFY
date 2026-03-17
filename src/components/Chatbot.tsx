import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Bot, Zap } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  time: string;
}

const initialMessages: Message[] = [
  {
    id: '1',
    text: 'Hey there! I\'m your Event Assistant. How can I help you manage your events today?',
    isBot: true,
    time: 'Just now',
  },
];

const botResponses: Record<string, string[]> = {
  default: [
    'I can help you check ticket sales, view attendee stats, or suggest marketing tips!',
    'Try asking me about "ticket sales" or "upcoming events"!',
    'Need help with event planning? I\'m here to assist!',
  ],
  ticket: [
    'Great news! You\'ve sold 45 tickets today. Keep it up!',
    'Ticket sales are looking strong. Neon Nights Festival is 85% sold out!',
  ],
  event: [
    'You have 5 upcoming events. Tech Innovation Summit is next week!',
    'Your events are performing well. Average attendance is 92%!',
  ],
  revenue: [
    'Your total revenue this month is ₹2,00,000. That\'s 23% higher than last month!',
    'Revenue is trending up! Gaming Championship is your top earner.',
  ],
  help: [
    'Here are some things I can help with:\n• Check ticket sales\n• View event analytics\n• Get marketing tips\n• See attendee stats',
    'I can assist with event management tasks. What would you like to know?',
  ],
  about: [
    'EVENTIFY is a cutting-edge, Neo-Brutalist event management platform designed for speed and style. I help you handle everything from venue booking to live QR check-ins!',
    'Eventify features a powerful dashboard, real-time analytics, and a seamless ticket management system, all wrapped in a bold, high-contrast aesthetic.',
  ],
  owner: [
    'Eventify was created and developed by Shivam Gupta (ShivamWeb), a visionary developer focused on blending premium aesthetics with powerful functionality.',
    'The mastermind behind this platform is Shivam Gupta. You can find more of his work at shivamweb.in!',
  ],
};

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase();
    if (lowerMsg.includes('ticket') || lowerMsg.includes('sale')) {
      return botResponses.ticket[Math.floor(Math.random() * botResponses.ticket.length)];
    }
    if (lowerMsg.includes('event') || lowerMsg.includes('upcoming')) {
      return botResponses.event[Math.floor(Math.random() * botResponses.event.length)];
    }
    if (lowerMsg.includes('revenue') || lowerMsg.includes('money') || lowerMsg.includes('income')) {
      return botResponses.revenue[Math.floor(Math.random() * botResponses.revenue.length)];
    }
    if (lowerMsg.includes('about') || lowerMsg.includes('software') || lowerMsg.includes('app') || lowerMsg.includes('what is')) {
      return botResponses.about[Math.floor(Math.random() * botResponses.about.length)];
    }
    if (lowerMsg.includes('owner') || lowerMsg.includes('creator') || lowerMsg.includes('who') || lowerMsg.includes('shivam')) {
      return botResponses.owner[Math.floor(Math.random() * botResponses.owner.length)];
    }
    if (lowerMsg.includes('help') || lowerMsg.includes('?')) {
      return botResponses.help[Math.floor(Math.random() * botResponses.help.length)];
    }
    return botResponses.default[Math.floor(Math.random() * botResponses.default.length)];
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      time: 'Just now',
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate bot typing
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputValue),
        isBot: true,
        time: 'Just now',
      };
      setMessages(prev => [...prev, botMessage]);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Button with Event Theme */}
      <div className="fixed bottom-6 right-6 z-50 group">
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-4 px-3 py-1 bg-black text-white text-xs font-black uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border-2 border-black shadow-[4px_4px_0px_#FFD93D]">
          Event Assistant
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'w-16 h-16 sm:w-20 sm:h-20 bg-[#FFD93D] border-4 border-black',
            'shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000]',
            'hover:-translate-x-1 hover:-translate-y-1 transition-all duration-300',
            'flex items-center justify-center relative overflow-visible',
            'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
            !isOpen && 'animate-neo-float'
          )}
          aria-label="Open event assistant"
        >
          {isOpen ? (
            <X className="w-8 h-8 sm:w-10 sm:h-10 transition-transform hover:rotate-90 duration-300" />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Ticket Base Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white border-4 border-black rotate-12 flex items-center justify-center shadow-[4px_4px_0px_#000]">
                  <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
                </div>
              </div>

              {/* Floating Sparkle / Zap */}
              <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-[#FF6B6B] border-4 border-black p-1 sm:p-1.5 shadow-[3px_3px_0px_#000] -rotate-12 animate-pulse">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-white fill-current" />
              </div>

              {/* Decorative Dot/Confetti */}
              <div className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-4 sm:h-4 bg-[#C4B5FD] border-2 border-black rounded-full shadow-[2px_2px_0px_#000] animate-bounce" />
            </div>
          )}
        </button>
      </div>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96">
          <NeoCard className="overflow-hidden" rotation={-1}>
            {/* Header */}
            <div className="bg-[#FFD93D] border-b-4 border-black p-4 -mx-6 -mt-6 mb-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white border-4 border-black flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black uppercase">Event Assistant</h3>
                <p className="text-xs font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  AI Powered
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto space-y-3 mb-4 pr-2">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex gap-2',
                    message.isBot ? 'flex-row' : 'flex-row-reverse'
                  )}
                >
                  <div
                    className={cn(
                      'w-8 h-8 border-4 border-black flex items-center justify-center flex-shrink-0',
                      message.isBot ? 'bg-[#FFD93D]' : 'bg-[#C4B5FD]'
                    )}
                  >
                    {message.isBot ? (
                      <Bot className="w-4 h-4" />
                    ) : (
                      <span className="text-xs font-bold">SG</span>
                    )}
                  </div>
                  <div
                    className={cn(
                      'max-w-[75%] p-3 border-4 border-black text-sm',
                      message.isBot ? 'bg-white' : 'bg-[#FF6B6B]'
                    )}
                  >
                    <p className="whitespace-pre-line">{message.text}</p>
                    <span className="text-xs text-black/50 mt-1 block">{message.time}</span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 bg-white border-4 border-black font-semibold text-sm focus:outline-none focus:shadow-[3px_3px_0px_#000] focus:-translate-x-0.5 focus:-translate-y-0.5 transition-all"
              />
              <button
                onClick={handleSend}
                className="p-3 bg-[#FF6B6B] border-4 border-black shadow-[4px_4px_0px_#000] hover:shadow-[5px_5px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Suggestions */}
            <div className="mt-3 flex flex-wrap gap-2">
              {['Ticket sales', 'Revenue', 'About App', 'Who is the owner?'].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    setInputValue(suggestion);
                    setTimeout(handleSend, 100);
                  }}
                  className="px-3 py-1 bg-[#FFFDF5] border-2 border-black text-xs font-bold hover:bg-[#FFD93D] transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </NeoCard>
        </div>
      )}
    </>
  );
};
