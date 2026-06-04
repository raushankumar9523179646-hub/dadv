import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  clearSession,
  fetchCurrentUser,
  getStoredUser,
} from "../src/api/auth";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => {
        clearSession();
        navigate("/login");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  function handleSignOut() {
    clearSession();
    navigate("/login");
  }

  if (loading) {
    return (
      <div className="dashboard-placeholder">
        <p>Loading dashboard…</p>
      </div>
    );
  }

  return (
    <div className="dashboard-placeholder">
      <header>
        <div>
          <h1>COVID Analysis Dashboard</h1>
          {user ? (
            <p className="dashboard-user">Signed in as {user.name}</p>
          ) : null}
        </div>
        <button type="button" className="auth-button auth-button--small" onClick={handleSignOut}>
          Sign out
        </button>
      </header>
      <p>Your dashboard content will go here.</p>
      <Link to="/login" className="auth-link">
        Back to login
      </Link>
    </div>
  );
}
