import React, { useState, useEffect, useCallback } from "react";
import { DataTableProps } from "../../types";
import { TableRow } from "../TableRow";
import { generateChartData } from "../../utils/helpers";
import styles from "./DataTable.module.css";

export const DataTable: React.FC<DataTableProps> = ({ metrics }) => {
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);
  const [metricsWithCharts, setMetricsWithCharts] = useState(metrics);
  const [isLoading, setIsLoading] = useState(true);

  // Generate chart data on mount and simulate a loading state.
  useEffect(() => {
    // Simulate async data fetching
    setTimeout(() => {
      const updatedMetrics = metrics.map(metric => ({
        ...metric,
        chartData: generateChartData(metric.current)
      }));
      setMetricsWithCharts(updatedMetrics);
      setIsLoading(false);
    }, 100);
  }, [metrics]);

  const handleRowToggle = useCallback((metricId: string) => {
    setExpandedRowId((prev) => (prev === metricId ? null : metricId));
  }, []);

  if (isLoading) {
    return <div className={styles.loading}>Загрузка данных...</div>;
  }

  return (
    <div className={styles.tableWrapper}>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th className={styles.th}>Показатель</th>
              <th className={styles.th}>Текущий день</th>
              <th className={styles.th}>Вчера</th>
              <th className={styles.th}>Этот день недели</th>
            </tr>
          </thead>
          <tbody>
            {metricsWithCharts.map((metric) => (
              <TableRow
                key={metric.id}
                metric={metric}
                isExpanded={expandedRowId === metric.id}
                onToggle={() => handleRowToggle(metric.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};