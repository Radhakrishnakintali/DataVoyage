import { Dialog, DialogTitle, DialogContent, IconButton, Box, Typography } from '@mui/material';
import { Close } from '@mui/icons-material';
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
    <Dialog 
      open={isOpen} 
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: { 
          maxHeight: '90vh',
          overflow: 'hidden'
        }
      }}
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h5" component="div" fontWeight="bold">
            {title}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      
      <DialogContent sx={{ p: 3, overflow: 'hidden' }}>
        <ChartCard
          chartType={chartType}
          title={title}
          onMaximize={onClose}
          isMaximized={true}
          globalDateRange={globalDateRange}
        />
      </DialogContent>
    </Dialog>
  );
}
