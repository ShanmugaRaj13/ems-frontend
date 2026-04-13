import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from '../store/slices/authSlice';

/**
 * ProtectedRoute
 * ─────────────────────────────────────────────────────────────
 * Guards any route that requires authentication.
 * Reads isLoggedIn directly from Redux (Boolean token check),
 * so it re-evaluates the moment the token changes in the store.
 *
 * Saves the attempted path in location.state.from so the login
 * page can redirect back after a successful login.
 */
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const location   = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
