import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { errorText } from "../api/client.js";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext.jsx";

// This page has no link anywhere on the public site. Open it by typing /admin-login.
export default function AdminLogin() {
  const { authed, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (authed) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(username, password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.response?.status === 401 ? "Wrong username or password, or not an admin account." : errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card rise" onSubmit={submit}>
        <img src={logo} alt="Sakthi Software Solutions logo" />
        <h1 className="hd">Admin sign in</h1>
        <p className="muted">Only staff can open this panel.</p>
        <label htmlFor="u">Username</label>
        <input id="u" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
        <label htmlFor="p">Password</label>
        <input id="p" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
      </form>
    </div>
  );
}
