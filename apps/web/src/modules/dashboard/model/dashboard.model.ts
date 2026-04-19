export interface MetricCard {
  title: string;
  value: string;
  delta: string;
  description: string;
}

export interface RecentActivityItem {
  id: string;
  title: string;
  description: string;
  date: string;
}

export interface StatusPanelItem {
  title: string;
  value: string;
  icon: string;
  color: string;
}
