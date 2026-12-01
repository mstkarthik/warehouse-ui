
import { useCallback, useEffect, useState } from "react";
import {
  getUsers,
  createUser,
  updateUser,
  resetUserPassword,
  type WarehouseUser,
} from "../api/users";
import { useAuth } from "../context/AuthContext";
import { RefreshCw, UserPlus, Users as UsersIcon } from "lucide-react";
import "../App.css";
import axios from "axios";


function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) {
    return fallback;
  }

  const data: unknown = error.response?.data;

  if (typeof data === "string") {
    return data;
  }

  if (typeof data === "object" && data !== null) {
    const messages = Object.entries(data).map(([key, value]) => {
      const details = Array.isArray(value)
        ? value.map(String).join(", ")
        : String(value);

      return `${key}: ${details}`;
    });

    if (messages.length > 0) {
      return messages.join(" | ");
    }
  }

  return fallback;
}

export default function Users() {
  const { user } = useAuth();

  const [users, setUsers] = useState<WarehouseUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    role: "TECHNICIAN" as "TECHNICIAN" | "AUDITOR",
    password: "",
  });

  const loadUsers = useCallback(async () => {
    try {
      setError("");
      const data = await getUsers();
      setUsers(data);
    } catch {
      setError("Unable to load users. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

 useEffect(() => {
  const initialFetch = window.setTimeout(() => {
    void loadUsers();
  }, 0);

  return () => window.clearTimeout(initialFetch);
}, [loadUsers]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setMessage("");

      await createUser(form);

      setMessage("User created successfully.");
      setForm({
        username: "",
        email: "",
        first_name: "",
        last_name: "",
        role: "TECHNICIAN",
        password: "",
      });

      setShowForm(false);
      await loadUsers();
    } catch (err: unknown) {
  setError(getApiErrorMessage(err, "Unable to create user."));
} finally {
      setSubmitting(false);
    }
  };

  const handleRoleChange = async (
    id: number,
    role: "TECHNICIAN" | "AUDITOR"
  ) => {
    try {
      setError("");
      await updateUser(id, { role });
      setMessage("User role updated.");
      await loadUsers();
    } catch {
      setError("Unable to update user role.");
    }
  };

  const handleStatusChange = async (
    id: number,
    is_active: boolean
  ) => {
    try {
      setError("");
      await updateUser(id, { is_active });
      setMessage("User status updated.");
      await loadUsers();
    } catch {
      setError("Unable to update user status.");
    }
  };


const handlePasswordReset = async (id: number) => {
  const newPassword = window.prompt("Enter the new password:");

  if (!newPassword) return;

  try {
    setError("");
    setMessage("");

    const response = await resetUserPassword(id, newPassword);

    setMessage(response.message || "Password reset successfully.");
  }  catch (err: unknown) {
  console.error("Password reset failed:", err);

  setError(
    getApiErrorMessage(err, "Unable to reset password.")
  );
}
};


  if (user?.role !== "ADMIN") {
    return <div className="dashboard">Access denied. Admin only.</div>;
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>User Management</h1>
          <p>Manage warehouse users, roles and account access.</p>
        </div>

        <div className="user-page-actions">
          <button className="refresh-button" onClick={loadUsers}>
            <RefreshCw size={16} /> Refresh
          </button>

          <button
            className="create-user-button"
            onClick={() => {
              setShowForm(!showForm);
              setError("");
              setMessage("");
            }}
          >
            <UserPlus size={16} /> Create User
          </button>
        </div>
      </header>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <section className="user-form-panel">
          <h2>Create New User</h2>

          <form onSubmit={handleCreate}>
            <div className="user-form-grid">
              <input
                placeholder="Username"
                required
                value={form.username}
                onChange={(e) =>
                  setForm({ ...form, username: e.target.value })
                }
              />

              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />

              <input
                placeholder="First Name"
                value={form.first_name}
                onChange={(e) =>
                  setForm({ ...form, first_name: e.target.value })
                }
              />

              <input
                placeholder="Last Name"
                value={form.last_name}
                onChange={(e) =>
                  setForm({ ...form, last_name: e.target.value })
                }
              />

              <select
                value={form.role}
                onChange={(e) =>
                  setForm({
                    ...form,
                    role: e.target.value as "TECHNICIAN" | "AUDITOR",
                  })
                }
              >
                <option value="TECHNICIAN">Technician</option>
                <option value="AUDITOR">Auditor</option>
              </select>

              <input
                type="password"
                placeholder="Temporary Password"
                required
                minLength={8}
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </div>

            <div className="user-form-actions">
              <button type="submit" disabled={submitting}>
                {submitting ? "Creating..." : "Save User"}
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="user-table-panel">
        <div className="user-table-heading">
          <h2>
            <UsersIcon size={20} /> Registered Users
          </h2>
          <span>{users.length} users</span>
        </div>

        {loading ? (
          <p>Loading users...</p>
        ) : (
          <div className="table-responsive">
            <table className="user-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((item) => (
                  <tr key={item.id}>
                    <td>{item.username}</td>
                    <td>{`${item.first_name} ${item.last_name}`.trim() || "-"}</td>
                    <td>{item.email || "-"}</td>

                    <td>
                      {item.role === "ADMIN" ? (
                        <strong>ADMIN</strong>
                      ) : (
                        <select
                          value={item.role}
                          onChange={(e) =>
                            handleRoleChange(
                              item.id,
                              e.target.value as "TECHNICIAN" | "AUDITOR"
                            )
                          }
                        >
                          <option value="TECHNICIAN">Technician</option>
                          <option value="AUDITOR">Auditor</option>
                        </select>
                      )}
                    </td>

                    <td>
                      <span
                        className={
                          item.is_active ? "user-active" : "user-inactive"
                        }
                      >
                        {item.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      {item.role !== "ADMIN" && (
                        <div className="user-row-actions">
                          <button
                            onClick={() =>
                              handleStatusChange(item.id, !item.is_active)
                            }
                          >
                            {item.is_active ? "Deactivate" : "Activate"}
                          </button>

                          <button
                            onClick={() => handlePasswordReset(item.id)}
                          >
                            Reset Password
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td colSpan={6}>No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
