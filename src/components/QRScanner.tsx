import { useState } from 'react';
import { Camera, Scan, CheckCircle, XCircle, Ticket } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoButton } from './ui/NeoButton';
import { NeoBadge } from './ui/NeoBadge';
import { cn } from '@/lib/utils';

interface ScanResult {
  status: 'success' | 'error' | null;
  message: string;
  ticketId?: string;
  attendeeName?: string;
}

export const QRScanner: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [lastScan, setLastScan] = useState<ScanResult>({
    status: null,
    message: 'No recent scans',
  });

  const handleScan = () => {
    setIsScanning(true);
    
    // Simulate scanning delay
    setTimeout(() => {
      setIsScanning(false);
      // Simulate random scan result
      const isSuccess = Math.random() > 0.3;
      if (isSuccess) {
        setLastScan({
          status: 'success',
          message: 'Ticket validated successfully!',
          ticketId: 'TKT-' + Math.floor(Math.random() * 10000),
          attendeeName: 'John Doe',
        });
      } else {
        setLastScan({
          status: 'error',
          message: 'Invalid or expired ticket',
        });
      }
    }, 2000);
  };

  return (
    <NeoCard rotation={-1}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <Scan className="w-6 h-6" />
          Quick Scanner
        </h2>
        <NeoBadge variant="secondary" rotation={2}>Beta</NeoBadge>
      </div>

      {/* Scanner Area */}
      <div className="relative mb-4">
        <div
          className={cn(
            'aspect-square bg-[#FFFDF5] border-4 border-black flex items-center justify-center overflow-hidden',
            isScanning && 'animate-pulse'
          )}
        >
          {isScanning ? (
            <div className="text-center">
              <div className="w-20 h-20 border-4 border-black border-t-[#FF6B6B] rounded-full animate-spin mx-auto mb-4" />
              <p className="font-black uppercase">Scanning...</p>
            </div>
          ) : (
            <div className="text-center p-6">
              <div className="w-24 h-24 bg-white border-4 border-black mx-auto mb-4 flex items-center justify-center shadow-[6px_6px_0px_#000]">
                <Camera className="w-10 h-10" />
              </div>
              <p className="font-bold text-sm uppercase mb-2">Position QR Code</p>
              <p className="text-xs text-black/60">Align within the frame</p>
            </div>
          )}
        </div>

        {/* Corner markers */}
        {!isScanning && (
          <>
            <div className="absolute top-2 left-2 w-6 h-6 border-t-4 border-l-4 border-[#FF6B6B]" />
            <div className="absolute top-2 right-2 w-6 h-6 border-t-4 border-r-4 border-[#FF6B6B]" />
            <div className="absolute bottom-2 left-2 w-6 h-6 border-b-4 border-l-4 border-[#FF6B6B]" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-b-4 border-r-4 border-[#FF6B6B]" />
          </>
        )}
      </div>

      {/* Scan Button */}
      <NeoButton
        onClick={handleScan}
        disabled={isScanning}
        className="w-full justify-center mb-4"
      >
        <Camera className="w-5 h-5 mr-2" />
        {isScanning ? 'Scanning...' : 'Open Camera'}
      </NeoButton>

      {/* Last Scan Result */}
      <div
        className={cn(
          'p-4 border-4 border-black',
          lastScan.status === 'success'
            ? 'bg-green-100'
            : lastScan.status === 'error'
            ? 'bg-red-100'
            : 'bg-[#FFFDF5]'
        )}
      >
        <p className="text-xs font-bold uppercase text-black/60 mb-2">Last Scan</p>
        <div className="flex items-center gap-3">
          {lastScan.status === 'success' && (
            <CheckCircle className="w-6 h-6 text-green-600" />
          )}
          {lastScan.status === 'error' && (
            <XCircle className="w-6 h-6 text-red-600" />
          )}
          {lastScan.status === null && (
            <Ticket className="w-6 h-6 text-black/40" />
          )}
          <div>
            <p className="font-bold">{lastScan.message}</p>
            {lastScan.ticketId && (
              <p className="text-sm text-black/60 font-mono">{lastScan.ticketId}</p>
            )}
            {lastScan.attendeeName && (
              <p className="text-sm text-black/60">{lastScan.attendeeName}</p>
            )}
          </div>
        </div>
      </div>
    </NeoCard>
  );
};
