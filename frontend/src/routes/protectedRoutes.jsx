import { Navigate, Outlet } from 'react-router';
import facade from '../services/apiFacade';

function ProtectedRoute() {
  console.log('ProtectedRoute:', facade.loggedIn());

  return facade.loggedIn() ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
