export interface ChartDataPoint {
  name: string;
  value: number;
  date?: string;
}

export interface ScatterDataPoint {
  x: number;
  y: number;
  name: string;
}

export interface RadarDataPoint {
  subject: string;
  value: number;
}

export const statsData = {
  totalUsers: 24853,
  revenue: 142320,
  orders: 8429,
  conversion: 3.24
};

export const salesTrendsData: ChartDataPoint[] = [
  { name: 'Mon', value: 65, date: '2024-01-01' },
  { name: 'Tue', value: 59, date: '2024-01-02' },
  { name: 'Wed', value: 80, date: '2024-01-03' },
  { name: 'Thu', value: 81, date: '2024-01-04' },
  { name: 'Fri', value: 56, date: '2024-01-05' },
  { name: 'Sat', value: 55, date: '2024-01-06' },
  { name: 'Sun', value: 40, date: '2024-01-07' }
];

export const revenueByCategory: ChartDataPoint[] = [
  { name: 'Electronics', value: 12000 },
  { name: 'Clothing', value: 19000 },
  { name: 'Books', value: 3000 },
  { name: 'Home', value: 5000 },
  { name: 'Sports', value: 2000 },
  { name: 'Beauty', value: 3000 }
];

export const userGrowthData: ChartDataPoint[] = [
  { name: 'Jan', value: 1000 },
  { name: 'Feb', value: 1200 },
  { name: 'Mar', value: 1500 },
  { name: 'Apr', value: 1800 },
  { name: 'May', value: 2200 },
  { name: 'Jun', value: 2800 },
  { name: 'Jul', value: 3200 }
];

export const trafficSourcesData: ChartDataPoint[] = [
  { name: 'Direct', value: 300 },
  { name: 'Social', value: 50 },
  { name: 'Referral', value: 100 }
];

export const performanceData: ScatterDataPoint[] = [
  { x: 10, y: 20, name: 'Campaign A' },
  { x: 15, y: 25, name: 'Campaign B' },
  { x: 20, y: 30, name: 'Campaign C' },
  { x: 25, y: 28, name: 'Campaign D' },
  { x: 30, y: 35, name: 'Campaign E' },
  { x: 35, y: 40, name: 'Campaign F' }
];

export const skillsData: RadarDataPoint[] = [
  { subject: 'React', value: 90 },
  { subject: 'Node.js', value: 75 },
  { subject: 'Python', value: 80 },
  { subject: 'Design', value: 60 },
  { subject: 'DevOps', value: 70 },
  { subject: 'Testing', value: 85 },
  { subject: 'Communication', value: 95 }
];
