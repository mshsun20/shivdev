// import React from 'react'
// import { Navigate } from "react-router";
// import { useSelector } from "react-redux";
// import Loader from "../components/Loader";

// const PublicRoute = ({ children }) => {
//     const { loading, isAuthenticated } = useSelector((state) => state.auth);
//     if (loading) return <Loader />;
//     if (isAuthenticated) return <Navigate to={`/dashboard`} replace />;
//     return children;
// }

// export default React.memo(PublicRoute)



import React from "react";
import { Navigate } from "react-router";
import { useSelector } from "react-redux";
import Loader from "../components/Loader";

const PREVIEW_MODE =
    import.meta.env.DEV &&
    import.meta.env.VITE_ADMIN_PREVIEW_MODE === "true";

const PublicRoute = ({ children }) => {
    const { loading, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    // Redirect login page to dashboard in preview mode.
    if (PREVIEW_MODE) {
        return <Navigate to="/dashboard" replace />;
    }

    if (loading) {
        return <Loader />;
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};

export default React.memo(PublicRoute);
