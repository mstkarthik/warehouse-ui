
import { useCallback, useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import {
  getWarehouseDashboard,
  type WarehouseDashboard,
} from "../api/warehouse";

function AuditorDashboard() {
  const [data, setData] = useState<WarehouseDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      const result = await getWarehouseDashboard();
      setData(result);
      setError("");
    } catch (err) {
      console.error("Unable to load auditor dashboard", err);
      setError("Unable to load occupancy dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialFetch = window.setTimeout(() => {
      void loadDashboard();
    }, 0);

    const interval = window.setInterval(() => {
      void loadDashboard();
    }, 30000);

    return () => {
      window.clearTimeout(initialFetch);
      window.clearInterval(interval);
    };
  }, [loadDashboard]);

  if (loading) {
    return (
      <section className="auditor-panel">
        Loading occupancy dashboard...
      </section>
    );
  }

  if (error || !data) {
    return (
      <section className="auditor-panel">
        <p className="error-message">
          {error || "No dashboard data available."}
        </p>
        <button onClick={() => void loadDashboard()}>Retry</button>
      </section>
    );
  }

  const chartData = data.history.map((item) => ({
    ...item,
    date: new Date(`${item.date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    }),
  }));

  return (
    <section className="auditor-dashboard">
      <div className="auditor-heading">
        <div>
          <h2>Occupancy Analytics</h2>
          <p>
            Warehouse utilization and historical occupancy overview.
          </p>
        </div>

        <button onClick={() => void loadDashboard()}>
          Refresh Analytics
        </button>
      </div>

      <div className="auditor-stats">
        <div className="auditor-stat-card">
          <span>Total Storage Locations</span>
          <strong>{data.current.total_locations}</strong>
        </div>

        <div className="auditor-stat-card">
          <span>Occupied Locations</span>
          <strong>{data.current.occupied_locations}</strong>
        </div>

        <div className="auditor-stat-card">
          <span>Free Locations</span>
          <strong>{data.current.free_locations}</strong>
        </div>

        <div className="auditor-stat-card">
          <span>Occupancy Rate</span>
          <strong>{data.current.occupancy_percentage}%</strong>
        </div>
      </div>

      <div className="auditor-chart-panel">
        <h3>Seven-Day Warehouse Occupancy</h3>

        {chartData.length > 0 ? (
          <>
            <div className="auditor-chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="occupied"
                    name="Occupied"
                    fill="#ef4444"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="free"
                    name="Free"
                    fill="#22c55e"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <p className="chart-description">
              Each date represents the end-of-day warehouse snapshot.
              Occupied and free counts are recorded separately for that day.
              A1, the transfer point, is excluded.
            </p>
          </>
        ) : (
          <p>No historical occupancy snapshots are available.</p>
        )}
      </div>

      <p className="last-updated">
        Analytics refresh automatically every 30 seconds.
      </p>
    </section>
  );
}

export default AuditorDashboard;
