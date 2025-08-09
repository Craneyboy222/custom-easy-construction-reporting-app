/* Analytics utilities */

// Track event with basic details
interface EventData {
  eventType: string;
  timestamp: Date;
  userId: number;
  details?: { [key: string]: any };
}

export function trackEvent(eventData: EventData): void {
  console.log('Tracking Event:', eventData);
  // Implement actual tracking logic here, such as sending data to an analytics server
}

// Aggregate data for dashboard
export function aggregateData(data: any[], field: string): { [key: string]: number } {
  return data.reduce((acc, item) => {
    acc[item[field]] = (acc[item[field]] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });
}
