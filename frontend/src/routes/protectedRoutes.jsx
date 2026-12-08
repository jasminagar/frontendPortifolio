import { Navigate, Outlet } from 'react-router';
import facade from '../services/apiSecurity';

function ProtectedRoute() {
  return facade.loggedIn() ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
