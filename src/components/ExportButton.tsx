import { useState } from 'react';
import { Download, FileText, FileSpreadsheet, FileJson, Check, X } from 'lucide-react';
import { NeoButton } from './ui/NeoButton';
import { NeoCard } from './ui/NeoCard';
import { cn } from '@/lib/utils';
import { exportToCSV, exportToJSON, exportToPDF } from '@/lib/exportUtils';

type ExportFormat = 'pdf' | 'csv' | 'json';

interface ExportOption {
  id: ExportFormat;
  label: string;
  icon: React.ElementType;
  color: string;
  description: string;
}

const exportOptions: ExportOption[] = [
  { id: 'pdf', label: 'PDF', icon: FileText, color: '#FF6B6B', description: 'Professional report' },
  { id: 'csv', label: 'CSV', icon: FileSpreadsheet, color: '#FFD93D', description: 'Spreadsheet data' },
  { id: 'json', label: 'JSON', icon: FileJson, color: '#C4B5FD', description: 'Raw data export' },
];

interface ExportButtonProps {
  data?: any[];
  filename?: string;
  title?: string;
  className?: string;
}

export const ExportButton: React.FC<ExportButtonProps> = ({
  data = [],
  filename = 'report',
  title = 'Event Report',
  className
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [exporting, setExporting] = useState<ExportFormat | null>(null);
  const [completed, setCompleted] = useState<ExportFormat | null>(null);

  const handleExport = async (format: ExportFormat) => {
    setExporting(format);

    try {
      if (format === 'csv') {
        exportToCSV(data, filename);
      } else if (format === 'json') {
        exportToJSON(data, filename);
      } else if (format === 'pdf') {
        exportToPDF(data, filename, title);
      }

      // Short delay for visual feedback
      await new Promise(resolve => setTimeout(resolve, 800));
      setCompleted(format);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setExporting(null);
    }

    // Reset after showing success
    setTimeout(() => {
      setCompleted(null);
      setIsOpen(false);
    }, 1500);
  };

  return (
    <div className={cn("relative", className)}>
      {/* Main Button */}
      <NeoButton
        variant="secondary"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-center"
      >
        <Download className="w-5 h-5 mr-2" />
        Export Report
      </NeoButton>

      {/* Dropdown */}
      {isOpen && (
        <div className="relative mt-4 z-10 animate-in slide-in-from-top-2 duration-200">
          <NeoCard className="p-2 space-y-2" rotation={1}>
            <div className="flex items-center justify-between mb-2 pb-2 border-b-2 border-black">
              <span className="font-bold uppercase text-sm">Choose Format</span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-black/10 border-2 border-transparent hover:border-black transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {exportOptions.map((option) => {
              const Icon = option.icon;
              const isExporting = exporting === option.id;
              const isCompleted = completed === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => handleExport(option.id)}
                  disabled={exporting !== null}
                  className={cn(
                    'w-full flex items-center gap-3 p-3 border-4 border-black transition-all',
                    'hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5',
                    isCompleted && 'bg-green-100',
                    exporting !== null && exporting !== option.id && 'opacity-50'
                  )}
                  style={{ backgroundColor: isCompleted ? undefined : option.color }}
                >
                  <div className="w-10 h-10 bg-white border-4 border-black flex items-center justify-center flex-shrink-0">
                    {isExporting ? (
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : isCompleted ? (
                      <Check className="w-5 h-5 text-green-600" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-black uppercase">{option.label}</p>
                    <p className="text-xs text-black/60">{option.description}</p>
                  </div>
                </button>
              );
            })}
          </NeoCard>
        </div>
      )}
    </div>
  );
};
