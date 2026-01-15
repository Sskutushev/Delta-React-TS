export interface ChartPoint {
  day: string;
  value: number;
}

export interface MetricData {
  id: string;
  label: string;
  current: number;
  yesterday: number;
  yesterdayChange: number;
  lastWeekSameDay: number;
  lastWeekStyle?: 'positive' | 'negative' | 'grey' | 'neutral';
  unit?: string;
  chartData: ChartPoint[];
}

export type CellStyle = "current" | "positive" | "negative" | "neutral" | "grey";

export interface DataTableProps {
  metrics: MetricData[];
}

export interface TableRowProps {
  metric: MetricData;
  isExpanded: boolean;
  onToggle: () => void;
}

export interface ChartSectionProps {
  data: ChartPoint[];
  metricLabel: string;
  isVisible: boolean;
}