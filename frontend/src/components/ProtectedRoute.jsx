import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Visitors who are not signed in are sent to the home page, not to the login page,
// so the hidden admin address is never revealed.
export default function ProtectedRoute({ children }) {
  const { authed } = useAuth();
  const location = useLocation();
  if (!authed) return <Navigate to="/" replace state={{ from: location }} />;
  return children;
}
