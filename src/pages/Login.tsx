
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Warehouse, LockKeyhole } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(username, password);
      navigate("/");
    } catch {
      setError("Invalid username or password. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand-icon">
          <Warehouse size={32} />
        </div>

        <h1>Warehouse Management</h1>
        <p className="muted">Sign in to your warehouse workspace</p>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit" disabled={submitting}>
            <LockKeyhole size={17} />
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="login-footer">Warehouse Operations Portal</p>
      </section>
    </main>
  );
}
