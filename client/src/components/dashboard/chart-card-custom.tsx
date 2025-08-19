import { useState, useRef } from 'react';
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

export function ChartCardCustom({ chartType, title, onMaximize, isMaximized = false, globalDateRange }: ChartCardProps) {
  const [localDateRange, setLocalDateRange] = useState<DateRange>('7days');
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [startDate, setStartDate] = useState(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const chartRef = useRef<HTMLDivElement>(null);
  
  const effectiveDateRange = globalDateRange || localDateRange;
  const { data, isLoading } = useChartData(chartType, effectiveDateRange);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMaximizeClick = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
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
        <div className="chart-loading">
          <div className="loading-spinner"></div>
          <span>Loading chart data...</span>
        </div>
      );
    }

    switch (chartType) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height="100%">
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
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="hsl(217, 91%, 60%)" />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'area':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="hsl(217, 91%, 60%)" fill="hsl(217, 91%, 60%)" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={(entry) => entry.name}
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
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis dataKey="value" />
              <Tooltip />
              <Scatter dataKey="value" fill="hsl(217, 91%, 60%)" />
            </ScatterChart>
          </ResponsiveContainer>
        );

      case 'radar':
        return (
          <ResponsiveContainer width="100%" height="100%">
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
    <div className="chart-card print-chart">
      <div className="chart-header">
        <div className="chart-title-section">
          <div className="drag-handle" title="Drag to reposition">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="4" cy="4" r="1"/>
              <circle cx="4" cy="8" r="1"/>
              <circle cx="4" cy="12" r="1"/>
              <circle cx="8" cy="4" r="1"/>
              <circle cx="8" cy="8" r="1"/>
              <circle cx="8" cy="12" r="1"/>
              <circle cx="12" cy="4" r="1"/>
              <circle cx="12" cy="8" r="1"/>
              <circle cx="12" cy="12" r="1"/>
            </svg>
          </div>
          <h3 className="chart-title">{title}</h3>
        </div>
        
        <div className="chart-actions no-print">
          <button
            className="icon-button"
            onClick={handleMaximizeClick}
            title={isMaximized ? "Minimize" : "Maximize"}
          >
            {isMaximized ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
              </svg>
            )}
          </button>
          
          <div className="menu-container">
            <button
              className="icon-button menu-button"
              onClick={handleMenuClick}
              title="Chart options"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="1"/>
                <circle cx="12" cy="5" r="1"/>
                <circle cx="12" cy="19" r="1"/>
              </svg>
            </button>
            
            {anchorEl && (
              <div className="dropdown-menu">
                <button className="menu-item" onClick={handlePrint}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/>
                  </svg>
                  Print Chart
                </button>
                <button className="menu-item" onClick={handleDownloadCSV}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                  </svg>
                  Download CSV
                </button>
                <button className="menu-item" onClick={handleDownloadExcel}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                  </svg>
                  Download Excel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {!isMaximized && (
        <div className="date-controls">
          <div className="calendar-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
            </svg>
          </div>
          
          <div className="date-picker-group">
            <div className="date-input-group">
              <label htmlFor={`start-${chartType}`}>Start Date:</label>
              <input
                id={`start-${chartType}`}
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="date-input"
              />
            </div>
            
            <div className="date-input-group">
              <label htmlFor={`end-${chartType}`}>End Date:</label>
              <input
                id={`end-${chartType}`}
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="date-input"
              />
            </div>
            
            <div className="preset-group">
              <select
                value={localDateRange}
                onChange={(e) => {
                  const range = e.target.value as DateRange;
                  setLocalDateRange(range);
                  const now = new Date();
                  const days = range === '7days' ? 7 : range === '30days' ? 30 : 90;
                  setStartDate(new Date(now.getTime() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
                  setEndDate(now.toISOString().split('T')[0]);
                }}
                className="preset-select"
              >
                <option value="7days">Last 7 days</option>
                <option value="30days">Last 30 days</option>
                <option value="90days">Last 90 days</option>
              </select>
            </div>
          </div>
        </div>
      )}
      
      <div className="chart-content">
        <div ref={chartRef} className="chart-container">
          {renderChart()}
        </div>
      </div>
    </div>
  );
}