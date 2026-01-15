import React from "react";
import { Layout } from "./components/Layout";
import { DataTable } from "./components/DataTable";
import { metricsData } from "./data/metricsData";
import styles from "./App.module.css";

const App: React.FC = () => {
  return (
    <div className={styles.app}>
      <Layout>
        <DataTable metrics={metricsData} />
      </Layout>
    </div>
  );
};

export default App;