import { ChartCardCustom } from './chart-card-custom';
import { DateRange } from '@/hooks/use-chart-data';

interface ChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  chartType: 'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'radar';
  title: string;
  globalDateRange?: DateRange;
}

export function ChartModalCustom({ isOpen, onClose, chartType, title, globalDateRange }: ChartModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close-button" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>
        
        <div className="modal-content">
          <ChartCardCustom
            chartType={chartType}
            title={title}
            onMaximize={onClose}
            isMaximized={true}
            globalDateRange={globalDateRange}
          />
        </div>
      </div>
    </div>
  );
}