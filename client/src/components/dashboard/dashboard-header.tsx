import { AppBar, Toolbar, Typography, Button, Select, FormControl, InputLabel, MenuItem, Box } from '@mui/material';
import { DateRange, Print } from '@mui/icons-material';

interface DashboardHeaderProps {
  globalDateRange: string;
  onGlobalDateRangeChange: (value: string) => void;
  onGlobalPrint: () => void;
}

export function DashboardHeader({ 
  globalDateRange, 
  onGlobalDateRangeChange, 
  onGlobalPrint 
}: DashboardHeaderProps) {
  return (
    <AppBar position="static" color="default" elevation={1} sx={{ backgroundColor: 'background.paper' }}>
      <Toolbar sx={{ maxWidth: '1280px', width: '100%', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 } }}>
        <Typography variant="h5" component="h1" sx={{ flexGrow: 1, fontWeight: 600, color: 'text.primary' }}>
          Analytics Dashboard
        </Typography>
        
        <Box display="flex" alignItems="center" gap={2}>
          <Box display="flex" alignItems="center" gap={1}>
            <DateRange sx={{ color: 'text.secondary', fontSize: 20 }} />
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <Select
                value={globalDateRange}
                onChange={(e) => onGlobalDateRangeChange(e.target.value)}
                variant="outlined"
              >
                <MenuItem value="7days">Last 7 days</MenuItem>
                <MenuItem value="30days">Last 30 days</MenuItem>
                <MenuItem value="90days">Last 90 days</MenuItem>
              </Select>
            </FormControl>
          </Box>
          
          <Button 
            onClick={onGlobalPrint} 
            variant="contained"
            startIcon={<Print />}
            sx={{ textTransform: 'none' }}
          >
            Print All
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
