import { useState, useEffect, useMemo } from 'react';
import { 
  salesTrendsData, 
  revenueByCategory, 
  userGrowthData, 
  trafficSourcesData, 
  performanceData, 
  skillsData 
} from '@/data/mock-data';

export type DateRange = '7days' | '30days' | '90days';

export function useChartData(chartType: string, dateRange: DateRange = '7days') {
  const [isLoading, setIsLoading] = useState(false);

  const data = useMemo(() => {
    switch (chartType) {
      case 'line':
        return salesTrendsData;
      case 'bar':
        return revenueByCategory;
      case 'area':
        return userGrowthData;
      case 'pie':
        return trafficSourcesData;
      case 'scatter':
        return performanceData;
      case 'radar':
        return skillsData;
      default:
        return [];
    }
  }, [chartType]);

  // Simulate loading when date range changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, [dateRange]);

  return { data, isLoading };
}
