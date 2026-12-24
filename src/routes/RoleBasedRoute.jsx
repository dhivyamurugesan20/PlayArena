import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function getDashboardHome(role) {
  if (role === 'OWNER') return '/owner';
  if (role === 'ADMIN') return '/admin';
  return '/player';
}

export default function RoleBasedRoute({ allowedRoles, children }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={getDashboardHome(user.role)} replace />;
  }

  return children;
}
