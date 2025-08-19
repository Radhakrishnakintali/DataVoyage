const statItems = [
  {
    title: 'Total Revenue',
    value: '$24,500',
    bgColor: '#3b82f6',
    iconColor: '#ffffff',
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
      </svg>
    )
  },
  {
    title: 'New Customers',
    value: '1,234',
    bgColor: '#10b981',
    iconColor: '#ffffff',
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    )
  },
  {
    title: 'Orders',
    value: '567',
    bgColor: '#f59e0b',
    iconColor: '#ffffff',
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z"/>
      </svg>
    )
  },
  {
    title: 'Growth Rate',
    value: '+12.5%',
    bgColor: '#8b5cf6',
    iconColor: '#ffffff',
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
      </svg>
    )
  }
];

export function StatsOverviewCustom() {
  return (
    <div className="stats-overview">
      {statItems.map((item, index) => (
        <div key={index} className="stat-card">
          <div className="stat-content">
            <div 
              className="stat-icon"
              style={{ 
                backgroundColor: item.bgColor,
                color: item.iconColor
              }}
            >
              <item.icon />
            </div>
            <div className="stat-info">
              <div className="stat-title">{item.title}</div>
              <div className="stat-value">{item.value}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}