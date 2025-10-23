import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRoute({ children, role }) {
  const { adminToken, userToken, userRole } = useSelector((state) => state.auth);

  if (role === 'admin') {
    if (!adminToken || userRole !== 'admin') {
      return <Navigate to="/admin/login" replace />;
    }
  }

  if (role === 'user') {
    if (!userToken || userRole !== 'user') {
      return <Navigate to="/user/login" replace />;
    }
  }

  return children;
}

