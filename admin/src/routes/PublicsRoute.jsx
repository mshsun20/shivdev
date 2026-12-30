import React from 'react';
import { Navigate } from 'react-router';
import { useSelector } from 'react-redux';

const previewMode = import.meta.env.DEV && import.meta.env.VITE_ADMIN_PREVIEW_MODE === 'true';

const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  if (previewMode || isAuthenticated) return <Navigate to="/dashboard" replace />;
  return children;
}

export default React.memo(PublicRoute);
