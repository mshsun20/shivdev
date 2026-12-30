import React from 'react';
import { Navigate } from 'react-router';
import { useSelector } from 'react-redux';

const previewMode = import.meta.env.DEV && import.meta.env.VITE_ADMIN_PREVIEW_MODE === 'true';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  if (previewMode) return children;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default React.memo(ProtectedRoute);
