import { useState } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { StatsOverviewCustom } from '@/components/dashboard/stats-overview-custom';
import { ChartCardCustom } from '@/components/dashboard/chart-card-custom';
import { ChartModalCustom } from '@/components/dashboard/chart-modal-custom';
import { DateRange } from '@/hooks/use-chart-data';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

interface LayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface ChartConfig {
  id: string;
  type: 'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'radar';
  title: string;
}

const chartConfigs: ChartConfig[] = [
  { id: 'sales-trends', type: 'line', title: 'Sales Trends' },
  { id: 'revenue-category', type: 'bar', title: 'Revenue by Category' },
  { id: 'user-growth', type: 'area', title: 'User Growth' },
  { id: 'traffic-sources', type: 'pie', title: 'Traffic Sources' },
  { id: 'performance-cost', type: 'scatter', title: 'Performance vs Cost' },
  { id: 'skills-assessment', type: 'radar', title: 'Skills Assessment' }
];

const defaultLayouts = {
  lg: [
    { i: 'sales-trends', x: 0, y: 0, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'revenue-category', x: 6, y: 0, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'user-growth', x: 0, y: 5, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'traffic-sources', x: 6, y: 5, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'performance-cost', x: 0, y: 10, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'skills-assessment', x: 6, y: 10, w: 6, h: 5, minW: 4, minH: 4 }
  ],
  md: [
    { i: 'sales-trends', x: 0, y: 0, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'revenue-category', x: 6, y: 0, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'user-growth', x: 0, y: 5, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'traffic-sources', x: 6, y: 5, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'performance-cost', x: 0, y: 10, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'skills-assessment', x: 6, y: 10, w: 6, h: 5, minW: 4, minH: 4 }
  ],
  sm: [
    { i: 'sales-trends', x: 0, y: 0, w: 12, h: 5, minW: 8, minH: 4 },
    { i: 'revenue-category', x: 0, y: 5, w: 12, h: 5, minW: 8, minH: 4 },
    { i: 'user-growth', x: 0, y: 10, w: 12, h: 5, minW: 8, minH: 4 },
    { i: 'traffic-sources', x: 0, y: 15, w: 12, h: 5, minW: 8, minH: 4 },
    { i: 'performance-cost', x: 0, y: 20, w: 12, h: 5, minW: 8, minH: 4 },
    { i: 'skills-assessment', x: 0, y: 25, w: 12, h: 5, minW: 8, minH: 4 }
  ]
};

export default function Dashboard() {
  const [globalDateRange, setGlobalDateRange] = useState<DateRange>('7days');
  const [layouts, setLayouts] = useState(defaultLayouts);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    chartType: 'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'radar';
    title: string;
  }>({
    isOpen: false,
    chartType: 'line',
    title: ''
  });

  const handleGlobalPrint = () => {
    window.print();
  };

  const handleMaximize = (chartType: 'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'radar', title: string) => {
    setModalState({
      isOpen: true,
      chartType,
      title
    });
  };

  const handleCloseModal = () => {
    setModalState({
      isOpen: false,
      chartType: 'line',
      title: ''
    });
  };

  const onLayoutChange = (layout: LayoutItem[], layouts: any) => {
    setLayouts(layouts);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Analytics Dashboard</h1>
        <div className="dashboard-controls">
          <select
            value={globalDateRange || ''}
            onChange={(e) => setGlobalDateRange(e.target.value as DateRange || undefined)}
            className="global-date-select"
          >
            <option value="">Individual date ranges</option>
            <option value="7days">Global: Last 7 days</option>
            <option value="30days">Global: Last 30 days</option>
            <option value="90days">Global: Last 90 days</option>
          </select>
          
          <button className="global-print-button" onClick={handleGlobalPrint}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/>
            </svg>
            Print All Charts
          </button>
        </div>
      </div>
      
      <div className="dashboard-main">
        <StatsOverviewCustom />
        
        <ResponsiveGridLayout
          className="layout"
          layouts={layouts}
          onLayoutChange={onLayoutChange}
          breakpoints={{ lg: 1200, md: 996, sm: 768 }}
          cols={{ lg: 12, md: 12, sm: 12 }}
          rowHeight={60}
          margin={[16, 16]}
          containerPadding={[0, 0]}
          compactType="vertical"
          preventCollision={false}
          resizeHandles={['se']}
          useCSSTransforms={true}
          isDraggable={true}
          isResizable={true}
          autoSize={true}
        >
          {chartConfigs.map((config) => (
            <div key={config.id}>
              <ChartCardCustom
                chartType={config.type}
                title={config.title}
                onMaximize={() => handleMaximize(config.type, config.title)}
                globalDateRange={globalDateRange}
              />
            </div>
          ))}
        </ResponsiveGridLayout>
      </div>

      <ChartModalCustom
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        chartType={modalState.chartType}
        title={modalState.title}
        globalDateRange={globalDateRange}
      />
    </div>
  );
}
