
import { useEffect, useState, useCallback } from "react";
import {
  getWarehouseMap,
  getShuttleStatus,
  type WarehouseMap,
  type WarehouseLocation,
  type ShuttleStatus,
  loadPallet,
  unloadPallet,
} from "../api/warehouse";
import axios from "axios";
import {
  RefreshCw,
  Warehouse,
  Package,
  CheckCircle,
  Boxes,
} from "lucide-react";

import "../App.css";
import { useAuth } from "../context/AuthContext";
import AuditorDashboard from "../components/AuditorDashboard";
import ActivityHistory from "../components/ActivityHistory";

function getErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) {
    return fallback;
  }

  const data: unknown = error.response?.data;

  if (typeof data === "object" && data !== null) {
    const payload = data as Record<string, unknown>;

    if (typeof payload.error === "string") {
      return payload.error;
    }

    const messages = Object.values(payload).flatMap((value) => {
      if (Array.isArray(value)) {
        return value.map(String);
      }

      return typeof value === "string" ? [value] : [];
    });

    if (messages.length > 0) {
      return messages.join(", ");
    }
  }

  return fallback;
}

function Dashboard() {
  const { user } = useAuth();

  // Warehouse states
  const [warehouse, setWarehouse] = useState<WarehouseMap | null>(null);
  const [selected, setSelected] = useState<WarehouseLocation | null>(null);
  const [shuttle, setShuttle] = useState<ShuttleStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Operation states
  const [showLoadForm, setShowLoadForm] = useState(false);
  const [operationMessage, setOperationMessage] = useState("");
  const [operationError, setOperationError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [form, setForm] = useState({
    pallet_number: "",
    barcode: "",
    product_name: "",
    quantity: "1",
    destination: "",
  });

  // Only Admin and Technician can operate
  const canOperate = ["ADMIN", "TECHNICIAN"].includes(
    user?.role ?? ""
  );

  // Fetch warehouse map
  const loadMap = useCallback(async () => {
    try {
      const data = await getWarehouseMap();

      setWarehouse(data);
      setError("");

      setSelected((previous) => {
        if (!previous) return null;

        return data.locations.find(
          (location) => location.id === previous.id
        ) ?? null;
      });
    } catch {
      setError("Unable to load warehouse data. Please check the backend.");
    } finally {
      setLoading(false);
    }
  }, []);

// Fetch shuttle status
const loadShuttle = useCallback(async () => {
  try {
    const data = await getShuttleStatus();
    setShuttle(data);
  } catch (error) {
    console.error("Unable to fetch shuttle status", error);
  }
}, []);

// Both functions are now declared before useEffect
useEffect(() => {
  const initialFetch = window.setTimeout(() => {
    void loadMap();
    void loadShuttle();
  }, 0);

  const interval = window.setInterval(() => {
    void loadMap();
    void loadShuttle();
  }, 5000);

  return () => {
    window.clearTimeout(initialFetch);
    window.clearInterval(interval);
  };
}, [loadMap, loadShuttle]);

  // Load pallet
  const handleLoad = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitting(true);
    setOperationMessage("");
    setOperationError("");

    try {
      const result = await loadPallet({
        ...form,
        quantity: Number(form.quantity),
      });

      setOperationMessage(
        `${result.message} Assigned location: ${result.location}`
      );

      setForm({
        pallet_number: "",
        barcode: "",
        product_name: "",
        quantity: "1",
        destination: "",
      });

      setShowLoadForm(false);
      setSelected(null);

      await loadMap();
    } catch (error: unknown) {
  setOperationError(
    getErrorMessage(error, "Unable to load pallet.")
  );
} finally {
      setSubmitting(false);
    }
  };

  // Unload pallet
  const handleUnload = async () => {
    if (!selected || selected.status !== "OCCUPIED") return;

    if (!window.confirm(
      `Unload pallet from ${selected.location_code}?`
    )) return;

    setSubmitting(true);
    setOperationMessage("");
    setOperationError("");

    try {
      const result = await unloadPallet(selected.location_code);

      setOperationMessage(result.message);
      setSelected(null);

      await loadMap();
    } catch (error: unknown) {
  setOperationError(
    getErrorMessage(error, "Unable to unload pallet.")
  );
} finally {
      setSubmitting(false);
    }
  };

  // Dashboard loading state
  if (loading) {
    return <div className="dashboard">Loading warehouse...</div>;
  }

  if (error && !warehouse) {
    return (
      <div className="dashboard">
        <p>{error}</p>
        <button onClick={loadMap}>Retry</button>
      </div>
    );
  }

  const locations = warehouse?.locations ?? [];

  const storage = locations.filter(
    (location) => !location.is_transfer_point
  );

  const occupied = storage.filter(
    (location) => location.status === "OCCUPIED"
  ).length;

  const free = storage.length - occupied;

  const occupancy = storage.length
    ? Math.round((occupied / storage.length) * 100)
    : 0;


  return (
     <main className="dashboard">

    {/* Auditor Analytics */}
    {(user?.role === "AUDITOR" || user?.role === "ADMIN") && (
      <AuditorDashboard />
    )}

    {/* Warehouse Overview Header */}
    <header className="dashboard-header">
      <div>
        <h1>Warehouse Overview</h1>
        <p>Monitor and manage warehouse storage locations.</p>
      </div>

      <button className="refresh-button" onClick={loadMap}>
        <RefreshCw size={16} /> Refresh
      </button>
    </header>

      {error && <p className="error-message">{error}</p>}

      {/* Statistics */}
      <section className="stats-grid">
        <div className="stat-card">
          <Warehouse />
          <span>Total Locations</span>
          <strong>{warehouse?.total_locations ?? 0}</strong>
        </div>

        <div className="stat-card">
          <Boxes />
          <span>Storage Locations</span>
          <strong>{warehouse?.storage_locations ?? 0}</strong>
        </div>

        <div className="stat-card">
          <Package />
          <span>Occupied</span>
          <strong>{occupied}</strong>
        </div>

        <div className="stat-card">
          <CheckCircle />
          <span>Available</span>
          <strong>{free}</strong>
        </div>
      </section>

      <section className="shuttle-panel">
  <div className="panel-heading">
    <div>
      <h2>Shuttle Status</h2>
      <p>Current warehouse shuttle information.</p>
    </div>

    <span className="shuttle-status">
      {shuttle?.status ?? "Unavailable"}
    </span>
  </div>

  {shuttle ? (
    <>
      <div className="shuttle-info">
        <div>
          <span>Shuttle Identifier</span>
          <strong>{shuttle.shuttle_identifier}</strong>
        </div>

        <div>
          <span>Battery Level</span>
          <strong>{shuttle.battery_percentage}%</strong>
        </div>
      </div>

      <div className="battery-track">
        <div
          className="battery-fill"
          style={{
            width: `${Math.max(0, Math.min(100, shuttle.battery_percentage))}%`,
          }}
        />
      </div>

      <small>
        Last updated: {new Date(shuttle.updated_at).toLocaleString()}
      </small>
    </>
  ) : (
    <p>Unable to retrieve shuttle information.</p>
  )}
</section>

      {/* Warehouse Map and Details */}
      <section className="warehouse-layout">

        <div className="warehouse-panel">
          <div className="panel-heading">
            <div>
              <h2>Warehouse Map</h2>
              <p>Select a location to inspect it.</p>
            </div>

            <span className="occupancy">
              {occupancy}% occupied
            </span>
          </div>

          <div className="legend">
            <span><i className="dot free-dot" /> Free</span>
            <span><i className="dot occupied-dot" /> Occupied</span>
            <span><i className="dot transfer-dot" /> Transfer point</span>
          </div>

          <div className="warehouse-grid">
            {locations
              .slice()
              .sort((a, b) =>
                a.row_number - b.row_number ||
                a.column_letter.localeCompare(b.column_letter)
              )
              .map((location) => {
                const className = location.is_transfer_point
                  ? "transfer-cell"
                  : location.status === "OCCUPIED"
                    ? "occupied-cell"
                    : "free-cell";

                return (
                  <button
                    key={location.id}
                    className={`warehouse-cell ${className} ${
                      selected?.id === location.id ? "selected-cell" : ""
                    }`}
                    onClick={() => setSelected(location)}
                  >
                    <strong>{location.location_code}</strong>

                    <small>
                      {location.is_transfer_point
                        ? "Transfer"
                        : location.status === "OCCUPIED"
                          ? "Occupied"
                          : "Free"}
                    </small>
                  </button>
                );
              })}
          </div>
        </div>

        {/* Location Details */}
        <aside className="details-panel">
          <h2>Location Details</h2>

          {!selected ? (
            <p>Select a warehouse location to view details.</p>
          ) : (
            <>
              <h3>{selected.location_code}</h3>

              <p>
                Status: <strong>{selected.status.replace("_", " ")}</strong>
              </p>

              <p>Row: {selected.row_number}</p>
              <p>Column: {selected.column_letter}</p>

              {selected.pallet && (
                <div className="pallet-details">
                  <h3>Pallet Information</h3>
                  <p>Pallet: {selected.pallet.pallet_number}</p>
                  <p>Barcode: {selected.pallet.barcode}</p>
                  <p>
                    Product: {selected.pallet.product_name ??
                      selected.pallet.product ?? "N/A"}
                  </p>
                  <p>Quantity: {selected.pallet.quantity}</p>
                </div>
              )}
            </>
          )}

          {/* Operation Buttons */}
          {canOperate && (
            <section className="operation-actions">
              <button
                className="load-button"
                onClick={() => {
                  setShowLoadForm(!showLoadForm);
                  setOperationError("");
                  setOperationMessage("");
                }}
              >
                + Load Pallet
              </button>

              {selected?.status === "OCCUPIED" && (
                <button
                  className="unload-button"
                  onClick={handleUnload}
                  disabled={submitting}
                >
                  {submitting
                    ? "Processing..."
                    : `Unload ${selected.location_code}`}
                </button>
              )}
            </section>
          )}

          {/* Operation Feedback */}
          {operationMessage && (
            <p className="success-message">{operationMessage}</p>
          )}

          {operationError && (
            <p className="error-message">{operationError}</p>
          )}

          {/* Load Pallet Form */}
          {showLoadForm && canOperate && (
            <form className="load-form" onSubmit={handleLoad}>
              <h2>Load New Pallet</h2>

              <label>Pallet Number</label>
              <input
                required
                value={form.pallet_number}
                onChange={(e) => setForm({
                  ...form,
                  pallet_number: e.target.value,
                })}
                placeholder="PALLET-001"
              />

              <label>Barcode</label>
              <input
                required
                value={form.barcode}
                onChange={(e) => setForm({
                  ...form,
                  barcode: e.target.value,
                })}
                placeholder="BC-10001"
              />

              <label>Product Name</label>
              <input
                required
                value={form.product_name}
                onChange={(e) => setForm({
                  ...form,
                  product_name: e.target.value,
                })}
                placeholder="Laptop"
              />

              <label>Quantity</label>
              <input
                type="number"
                min="1"
                required
                value={form.quantity}
                onChange={(e) => setForm({
                  ...form,
                  quantity: e.target.value,
                })}
              />

              <label>Destination</label>
              <input
                required
                value={form.destination}
                onChange={(e) => setForm({
                  ...form,
                  destination: e.target.value,
                })}
                placeholder="Mumbai"
              />

              <button type="submit" disabled={submitting}>
                {submitting ? "Processing..." : "Confirm Load"}
              </button>

              <button
                type="button"
                onClick={() => setShowLoadForm(false)}
              >
                Cancel
              </button>
            </form>
          )}
        </aside>
      </section>

      {(user?.role === "ADMIN" || user?.role === "AUDITOR") && (
        <ActivityHistory />
      )}

      <p className="last-updated">
        Warehouse data refreshes automatically every 5 seconds.
      </p>

    </main>
  );
}

export default Dashboard;
