import { Users, TrendingUp, ShoppingCart, Percent } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { statsData } from '@/data/mock-data';

const statItems = [
  {
    title: 'Total Users',
    value: statsData.totalUsers.toLocaleString(),
    icon: Users,
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    title: 'Revenue',
    value: `$${statsData.revenue.toLocaleString()}`,
    icon: TrendingUp,
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600'
  },
  {
    title: 'Orders',
    value: statsData.orders.toLocaleString(),
    icon: ShoppingCart,
    bgColor: 'bg-yellow-100',
    iconColor: 'text-yellow-600'
  },
  {
    title: 'Conversion',
    value: `${statsData.conversion}%`,
    icon: Percent,
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-600'
  }
];

export function StatsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statItems.map((item, index) => (
        <Card key={index} className="p-6">
          <div className="flex items-center">
            <div className={`p-2 ${item.bgColor} rounded-lg`}>
              <item.icon className={`h-5 w-5 ${item.iconColor}`} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{item.title}</p>
              <p className="text-2xl font-semibold text-gray-900">{item.value}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
