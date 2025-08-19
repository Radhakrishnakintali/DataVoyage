import { Card, CardContent, Box, Typography, Grid, Avatar } from '@mui/material';
import { People, TrendingUp, ShoppingCart, Percent } from '@mui/icons-material';
import { statsData } from '@/data/mock-data';

const statItems = [
  {
    title: 'Total Users',
    value: statsData.totalUsers.toLocaleString(),
    icon: People,
    bgColor: '#e3f2fd',
    iconColor: '#1976d2'
  },
  {
    title: 'Revenue',
    value: `$${statsData.revenue.toLocaleString()}`,
    icon: TrendingUp,
    bgColor: '#e8f5e8',
    iconColor: '#2e7d32'
  },
  {
    title: 'Orders',
    value: statsData.orders.toLocaleString(),
    icon: ShoppingCart,
    bgColor: '#fff3e0',
    iconColor: '#f57c00'
  },
  {
    title: 'Conversion',
    value: `${statsData.conversion}%`,
    icon: Percent,
    bgColor: '#f3e5f5',
    iconColor: '#7b1fa2'
  }
];

export function StatsOverview() {
  return (
    <Box sx={{ mb: 4 }}>
      <Grid container spacing={3}>
        {statItems.map((item, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Card sx={{ height: '100%', boxShadow: 1, '&:hover': { boxShadow: 2 } }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" alignItems="center">
                  <Avatar 
                    sx={{ 
                      backgroundColor: item.bgColor,
                      color: item.iconColor,
                      mr: 2,
                      width: 48,
                      height: 48
                    }}
                  >
                    <item.icon />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {item.title}
                    </Typography>
                    <Typography variant="h5" component="div" fontWeight="bold">
                      {item.value}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
