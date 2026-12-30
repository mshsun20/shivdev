// import React from 'react'
// import { Navigate } from 'react-router';
// import { useSelector } from 'react-redux';
// import Loader from "../components/Loader";

// const ProtectedRoute = ({ children }) => {
//     const { loading, isAuthenticated } = useSelector((state) => state.auth);
//     if (loading) return <Loader />;
//     if (!isAuthenticated) return <Navigate to={`/login`} replace />;
//     return children;
// }

// export default React.memo(ProtectedRoute)




import React from "react";
import { Navigate } from "react-router";
import { useSelector } from "react-redux";
import Loader from "../components/Loader";

const PREVIEW_MODE =
    import.meta.env.DEV &&
    import.meta.env.VITE_ADMIN_PREVIEW_MODE === "true";

const ProtectedRoute = ({ children }) => {
    const { loading, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    // Allow access to all admin pages in development preview mode.
    if (PREVIEW_MODE) {
        return children;
    }

    if (loading) {
        return <Loader />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default React.memo(ProtectedRoute);
