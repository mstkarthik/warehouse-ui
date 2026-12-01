
import { useCallback, useEffect, useState } from "react";
import {
  getWarehouseActivities,
  type WarehouseActivity,
} from "../api/warehouse";
import {
  RefreshCw,
  History,
  ArrowDownToLine,
  ArrowUpFromLine,
} from "lucide-react";

export default function ActivityHistory() {
  const [activities, setActivities] = useState<WarehouseActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchActivities = useCallback(async () => {
    try {
      setError("");
      const data = await getWarehouseActivities();
      setActivities(data);
    } catch (err) {
      console.error("Failed to fetch activities:", err);
      setError("Unable to load activity history.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialFetch = window.setTimeout(() => {
      void fetchActivities();
    }, 0);

    const interval = window.setInterval(() => {
      void fetchActivities();
    }, 30000);

    return () => {
      window.clearTimeout(initialFetch);
      window.clearInterval(interval);
    };
  }, [fetchActivities]);

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <section className="activity-section">
      <div className="activity-header">
        <div>
          <h2>
            <History size={20} /> Activity History
          </h2>
          <p>Recent warehouse pallet operations</p>
        </div>

        <button onClick={() => void fetchActivities()} disabled={loading}>
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {loading ? (
        <p>Loading activities...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : activities.length === 0 ? (
        <p>No warehouse activities recorded yet.</p>
      ) : (
        <div className="activity-table-wrapper">
          <table className="activity-table">
            <thead>
              <tr>
                <th>Action</th>
                <th>Pallet Number</th>
                <th>Location</th>
                <th>Performed By</th>
                <th>Date &amp; Time</th>
              </tr>
            </thead>

            <tbody>
              {activities.map((activity) => (
                <tr key={activity.id}>
                  <td>
                    <span
                      className={`activity-badge ${activity.action.toLowerCase()}`}
                    >
                      {activity.action === "LOAD" ? (
                        <ArrowDownToLine size={15} />
                      ) : (
                        <ArrowUpFromLine size={15} />
                      )}
                      {activity.action}
                    </span>
                  </td>
                  <td>{activity.pallet_number}</td>
                  <td>{activity.location_code || "A1"}</td>
                  <td>{activity.performed_by}</td>
                  <td>{formatDate(activity.performed_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
