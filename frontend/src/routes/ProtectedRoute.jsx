i
mport { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// allowedRoles: array of roles permitted here. If omitted, any logged-in
// user may pass (used for shared pages like "update password" if we add one).
export default function ProtectedRoute({ allowedRoles }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Logged in, but wrong role for this page - send them to their own home
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
