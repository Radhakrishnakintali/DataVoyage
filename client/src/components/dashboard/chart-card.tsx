import { useState, useRef } from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  IconButton, 
  Menu, 
  MenuItem, 
  Select, 
  FormControl, 
  InputLabel,
  Box,
  Typography,
  Chip,
  TextField
} from '@mui/material';
import { 
  MoreVert, 
  Fullscreen, 
  FullscreenExit, 
  DragIndicator, 
  DateRange as DateRangeIcon,
  CalendarToday 
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  ScatterChart, 
  Scatter, 
  RadarChart, 
  Radar, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { useChartData, DateRange } from '@/hooks/use-chart-data';
import { exportToCSV, exportToExcel, printChart } from '@/utils/export-utils';

interface ChartCardProps {
  chartType: 'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'radar';
  title: string;
  onMaximize: () => void;
  isMaximized?: boolean;
  globalDateRange?: DateRange;
}

const COLORS = ['hsl(217, 91%, 60%)', 'hsl(142, 76%, 36%)', 'hsl(45, 93%, 47%)', 'hsl(142, 69%, 58%)', 'hsl(336, 84%, 57%)'];

export function ChartCard({ chartType, title, onMaximize, isMaximized = false, globalDateRange }: ChartCardProps) {
  const [localDateRange, setLocalDateRange] = useState<DateRange>('7days');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [startDate, setStartDate] = useState<Date | null>(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
  const [endDate, setEndDate] = useState<Date | null>(new Date());
  const chartRef = useRef<HTMLDivElement>(null);
  
  const effectiveDateRange = globalDateRange || localDateRange;
  const { data, isLoading } = useChartData(chartType, effectiveDateRange);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    console.log('Menu clicked!');
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    console.log('Menu closing');
    setAnchorEl(null);
  };

  const handleMaximizeClick = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    console.log('Maximize clicked!', title);
    onMaximize();
  };

  const handlePrint = () => {
    const chartId = `chart-${chartType}-${Date.now()}`;
    if (chartRef.current) {
      chartRef.current.id = chartId;
      printChart(chartId, title);
    }
    handleMenuClose();
  };

  const handleDownloadCSV = () => {
    exportToCSV(data, `${title.toLowerCase().replace(/\s+/g, '-')}-${effectiveDateRange}`);
    handleMenuClose();
  };

  const handleDownloadExcel = () => {
    exportToExcel(data, `${title.toLowerCase().replace(/\s+/g, '-')}-${effectiveDateRange}`);
    handleMenuClose();
  };

  const renderChart = () => {
    if (isLoading) {
      return (
        <Box 
          display="flex" 
          justifyContent="center" 
          alignItems="center" 
          height={isMaximized ? 400 : 256}
          sx={{ backgroundColor: 'action.hover', borderRadius: 1 }}
        >
          <Box 
            sx={{
              width: 32,
              height: 32,
              border: '3px solid',
              borderColor: 'primary.main',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              '@keyframes spin': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' }
              }
            }}
          />
        </Box>
      );
    }

    const chartHeight = isMaximized ? 400 : 256;

    switch (chartType) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={chartHeight}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="hsl(217, 91%, 60%)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={chartHeight}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="hsl(142, 76%, 36%)" />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'area':
        return (
          <ResponsiveContainer width="100%" height={chartHeight}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="hsl(336, 84%, 57%)" fill="hsl(336, 84%, 57%)" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={chartHeight}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'scatter':
        return (
          <ResponsiveContainer width="100%" height={chartHeight}>
            <ScatterChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="x" type="number" />
              <YAxis dataKey="y" type="number" />
              <Tooltip />
              <Scatter dataKey="y" fill="hsl(0, 84%, 60%)" />
            </ScatterChart>
          </ResponsiveContainer>
        );

      case 'radar':
        return (
          <ResponsiveContainer width="100%" height={chartHeight}>
            <RadarChart data={data}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis />
              <Radar dataKey="value" stroke="hsl(217, 91%, 60%)" fill="hsl(217, 91%, 60%)" fillOpacity={0.2} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        );

      default:
        return <div>Unsupported chart type</div>;
    }
  };

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        boxShadow: 2,
        '&:hover': { boxShadow: 3 }
      }}
      className="print-chart"
    >
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box display="flex" alignItems="center" gap={1}>
            <DragIndicator 
              sx={{ 
                color: 'text.secondary', 
                cursor: 'move',
                '&:hover': { color: 'text.primary' }
              }} 
              className="drag-handle"
            />
            <Typography variant="h6" component="h3">
              {title}
            </Typography>
          </Box>
          
          <Box display="flex" alignItems="center" gap={1} className="no-print">
            <IconButton
              onClick={handleMaximizeClick}
              size="small"
              title={isMaximized ? "Minimize" : "Maximize"}
              sx={{ 
                '&:hover': { backgroundColor: 'action.hover' },
                zIndex: 1000
              }}
            >
              {isMaximized ? <FullscreenExit /> : <Fullscreen />}
            </IconButton>
            
            <IconButton
              onClick={handleMenuClick}
              size="small"
              sx={{ 
                border: 1, 
                borderColor: 'divider',
                '&:hover': { backgroundColor: 'action.hover' },
                zIndex: 1000
              }}
            >
              <MoreVert />
            </IconButton>
          </Box>
        </Box>
        
        {!isMaximized && (
          <Box display="flex" alignItems="center" flexWrap="wrap" gap={1} mt={2}>
            <CalendarToday sx={{ color: 'text.secondary', fontSize: 16 }} />
            
            <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Start Date"
                  value={startDate}
                  onChange={(newValue) => setStartDate(newValue)}
                  slotProps={{
                    textField: {
                      size: 'small',
                      sx: { minWidth: 140 }
                    }
                  }}
                />
                <DatePicker
                  label="End Date"
                  value={endDate}
                  onChange={(newValue) => setEndDate(newValue)}
                  slotProps={{
                    textField: {
                      size: 'small',
                      sx: { minWidth: 140 }
                    }
                  }}
                />
              </LocalizationProvider>
              
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <Select
                  value={localDateRange}
                  onChange={(e) => {
                    const range = e.target.value as DateRange;
                    setLocalDateRange(range);
                    const now = new Date();
                    const days = range === '7days' ? 7 : range === '30days' ? 30 : 90;
                    setStartDate(new Date(now.getTime() - days * 24 * 60 * 60 * 1000));
                    setEndDate(now);
                  }}
                  variant="outlined"
                  size="small"
                  displayEmpty
                >
                  <MenuItem value="7days">Last 7 days</MenuItem>
                  <MenuItem value="30days">Last 30 days</MenuItem>
                  <MenuItem value="90days">Last 90 days</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
        )}
      </Box>
      
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
        <Box ref={chartRef} sx={{ flexGrow: 1, minHeight: 0 }}>
          {renderChart()}
        </Box>
      </CardContent>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ zIndex: 9999 }}
      >
        <MenuItem onClick={handlePrint}>Print Chart</MenuItem>
        <MenuItem onClick={handleDownloadCSV}>Download CSV</MenuItem>
        <MenuItem onClick={handleDownloadExcel}>Download Excel</MenuItem>
      </Menu>
    </Card>
  );
}
