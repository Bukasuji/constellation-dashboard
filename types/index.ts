export type EventStatus = "Completed" | "In Progress";

export interface DashboardEvent {
  id: string;
  name: string;
  date: string;
  speaker: string;
  status: EventStatus;
}

export interface StatCard {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
}

export interface NavItem {
  label: string;
  href: string;
  icon: "home" | "events" | "speakers" | "reports" | "notifications" | "messages" | "settings";
  badge?: number;
  active?: boolean;
}
