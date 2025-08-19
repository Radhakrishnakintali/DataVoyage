import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ChartCard } from './chart-card';
import { DateRange } from '@/hooks/use-chart-data';

interface ChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  chartType: 'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'radar';
  title: string;
  globalDateRange?: DateRange;
}

export function ChartModal({ isOpen, onClose, chartType, title, globalDateRange }: ChartModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <DialogTitle className="text-2xl font-semibold text-gray-900">{title}</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="mt-6">
          <ChartCard
            chartType={chartType}
            title={title}
            onMaximize={onClose}
            isMaximized={true}
            globalDateRange={globalDateRange}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
