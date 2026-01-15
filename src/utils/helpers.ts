import { ChartPoint, CellStyle } from '../types';

export const formatNumber = (num: number): string => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

export const getCellStyle = (
  columnType: "current" | "yesterday" | "lastWeek",
  change?: number,
  isZeroChange?: boolean
): CellStyle => {
  if (columnType === "current") return "current";
  
  if (isZeroChange || change === 0) return 'grey';
  
  if (change === undefined) return "neutral";
  if (change > 0) return "positive";
  if (change < 0) return "negative";
  return "neutral";
};

export const generateChartData = (baseValue: number): ChartPoint[] => {
  const days = [
    "7 дней назад",
    "6 дней назад",
    "5 дней назад",
    "4 дня назад",
    "3 дня назад",
    "Вчера",
    "Сегодня",
  ];

  return days.map((day) => ({
    day,
    value: Math.round(baseValue * (1 + (Math.random() - 0.5) * 0.2)),
  }));
};

export const formatPercentage = (change: number): string => {
  const sign = change > 0 ? "+" : "";
  return `${sign}${change}%`;
};