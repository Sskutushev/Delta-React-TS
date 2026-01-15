import React from "react";
import { TableRowProps, MetricData, CellStyle } from "../../types";
import { ChartSection } from "../ChartSection";
import {
  formatNumber,
  getCellStyle,
  formatPercentage,
} from "../../utils/helpers";
import styles from "./TableRow.module.css";

export const TableRow: React.FC<TableRowProps> = React.memo(
  ({ metric, isExpanded, onToggle }) => {
    const yesterdayStyle = getCellStyle(
      "yesterday",
      metric.yesterdayChange,
      metric.yesterdayChange === 0
    );

    const lastWeekStyle =
      metric.lastWeekStyle ??
      (metric.lastWeekSameDay < metric.current ? "positive" : "neutral");

    return (
      <>
        <tr
          className={`${styles.dataRow} ${isExpanded ? styles.expanded : ""}`}
          onClick={onToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && onToggle()}
          aria-expanded={isExpanded}
        >
          <td className={styles.labelCell}>{metric.label}</td>
          <td className={`${styles.cell} ${styles.current}`}>
            {formatNumber(metric.current)}
          </td>
          <td className={`${styles.cell} ${styles[yesterdayStyle]}`}>
            {formatNumber(metric.yesterday)}{' '}
            <strong className={styles.percentage}>
              {formatPercentage(metric.yesterdayChange)}
            </strong>
          </td>
          <td className={`${styles.cell} ${styles[lastWeekStyle]}`}>
            {formatNumber(metric.lastWeekSameDay)}
          </td>
        </tr>
        {isExpanded && (
          <tr className={styles.chartRow}>
            <td colSpan={4} className={styles.chartCell}>
              <ChartSection
                data={metric.chartData}
                metricLabel={metric.label}
                isVisible={isExpanded}
              />
            </td>
          </tr>
        )}
      </>
    );
  }
);

TableRow.displayName = "TableRow";