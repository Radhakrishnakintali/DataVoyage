import { Calendar, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Analytics Dashboard</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <Select value={globalDateRange} onValueChange={onGlobalDateRangeChange}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button onClick={onGlobalPrint} className="flex items-center space-x-2">
              <Printer className="h-4 w-4" />
              <span>Print All</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
