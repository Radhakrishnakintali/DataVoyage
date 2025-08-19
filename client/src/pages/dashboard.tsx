import { useState } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { Box, Container } from '@mui/material';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { StatsOverview } from '@/components/dashboard/stats-overview';
import { ChartCard } from '@/components/dashboard/chart-card';
import { ChartModal } from '@/components/dashboard/chart-modal';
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
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <DashboardHeader
        globalDateRange={globalDateRange}
        onGlobalDateRangeChange={(value: string) => setGlobalDateRange(value as DateRange)}
        onGlobalPrint={handleGlobalPrint}
      />
      
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <StatsOverview />
        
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
              <ChartCard
                chartType={config.type}
                title={config.title}
                onMaximize={() => handleMaximize(config.type, config.title)}
                globalDateRange={globalDateRange}
              />
            </div>
          ))}
        </ResponsiveGridLayout>
      </Container>

      <ChartModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        chartType={modalState.chartType}
        title={modalState.title}
        globalDateRange={globalDateRange}
      />
    </Box>
  );
}
