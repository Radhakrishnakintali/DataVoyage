import { useState, useRef } from 'react';
import { MoreVertical, Expand, Combine, GripVertical, Calendar } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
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
  const chartRef = useRef<HTMLDivElement>(null);
  
  const effectiveDateRange = globalDateRange || localDateRange;
  const { data, isLoading } = useChartData(chartType, effectiveDateRange);

  const handlePrint = () => {
    const chartId = `chart-${chartType}-${Date.now()}`;
    if (chartRef.current) {
      chartRef.current.id = chartId;
      printChart(chartId, title);
    }
  };

  const handleDownloadCSV = () => {
    exportToCSV(data, `${title.toLowerCase().replace(/\s+/g, '-')}-${effectiveDateRange}`);
  };

  const handleDownloadExcel = () => {
    exportToExcel(data, `${title.toLowerCase().replace(/\s+/g, '-')}-${effectiveDateRange}`);
  };

  const renderChart = () => {
    if (isLoading) {
      return (
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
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
    <Card className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 chart-card print-chart h-full">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center space-x-2">
            <GripVertical className="h-5 w-5 text-gray-400 cursor-move drag-handle hover:text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
          </div>
          
          <div className="flex items-center space-x-2 no-print">
            <Button
              variant="ghost"
              size="icon"
              onClick={onMaximize}
              className="h-8 w-8 hover:bg-gray-100 dark:hover:bg-gray-700"
              title={isMaximized ? "Minimize" : "Maximize"}
            >
              {isMaximized ? <Combine className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-600"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 kebab-menu">
                <DropdownMenuItem onClick={handlePrint}>
                  <span>Print Chart</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDownloadCSV}>
                  <span>Download CSV</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDownloadExcel}>
                  <span>Download Excel</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        
        {!globalDateRange && !isMaximized && (
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-400" />
            <Select value={localDateRange} onValueChange={(value: DateRange) => setLocalDateRange(value)}>
              <SelectTrigger className="w-32 h-8 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      
      <div className="p-4 flex-1">
        <div ref={chartRef} className="h-full">
          {renderChart()}
        </div>
      </div>
    </Card>
  );
}
