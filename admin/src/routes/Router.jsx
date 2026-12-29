import React from "react";
import { Navigate, createBrowserRouter, RouterProvider } from "react-router";
import Layout from "../components/Layout";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicsRoute";
import Loader from "../components/Loader";

const Login = React.lazy(() => import("../pages/auth/Login"));
const Dashboard = React.lazy(() => import("../pages/dashboard/Dashboard"));
const Users = React.lazy(() => import("../pages/users/Users"));
const AddUser = React.lazy(() => import("../pages/users/AddUser"));
const ContentManagement = React.lazy(() => import("../pages/content/ContentManagement"));
const KnowledgeBase = React.lazy(() => import("../pages/content/knowledge-base/KnowledgeBase"));
const ArticleForm = React.lazy(() => import("../pages/content/knowledge-base/ArticleForm"));
const DistrictMaster = React.lazy(() => import("../pages/masters/district/DistrictMaster"));
const AddDistrictMapping = React.lazy(() => import("../pages/masters/district/AddDistrictMapping"));
const Profile = React.lazy(() => import("../pages/profile/Profile"));
const Placeholder = React.lazy(() => import("../pages/shared/Placeholder"));
const PrivilegeMaster = React.lazy(() => import("../pages/configuration/privilege/PrivilegeMaster"));
const PrivilegeForm = React.lazy(() => import("../pages/configuration/privilege/PrivilegeForm"));
const PrivilegeDetails = React.lazy(() => import("../pages/configuration/privilege/PrivilegeDetails"));
const RoleMaster = React.lazy(() => import("../pages/configuration/role/RoleMaster"));
const RoleForm = React.lazy(() => import("../pages/configuration/role/RoleForm"));
const RoleDetails = React.lazy(() => import("../pages/configuration/role/RoleDetails"));
const PermissionMaster = React.lazy(() => import("../pages/configuration/permission/PermissionMaster"));
const PermissionForm = React.lazy(() => import("../pages/configuration/permission/PermissionForm"));
const PermissionDetails = React.lazy(() => import("../pages/configuration/permission/PermissionDetails"));
const KnowledgeBaseCategoryMaster = React.lazy(() => import("../pages/configuration/kb-category/KnowledgeBaseCategoryMaster"));
const KnowledgeBaseCategoryForm = React.lazy(() => import("../pages/configuration/kb-category/KnowledgeBaseCategoryForm"));
const ApiClientMaster = React.lazy(() => import("../pages/configuration/api-client/ApiClientMaster"));
const ApiClientForm = React.lazy(() => import("../pages/configuration/api-client/ApiClientForm"));


const router = createBrowserRouter([
    { path: "/login", element: <PublicRoute><Login /></PublicRoute> },

    {
        path: "/",
        element: <Layout />,
        errorElement: <div>404! Page not found.</div>,

        children: [
            // Root
            { index: true, element: <Navigate to="/dashboard" replace /> },
            // Dashboard
            { path: "dashboard", element: <ProtectedRoute><Dashboard /></ProtectedRoute> },
            // =========================
            // USERS
            // =========================
            { path: "users", element: <ProtectedRoute><Users /></ProtectedRoute> },
            { path: "users/add", element: <ProtectedRoute><AddUser /></ProtectedRoute> },
            { path: "users/edit/:id", element: <ProtectedRoute><AddUser /></ProtectedRoute> },
            // =========================
            // CONTENT MANAGEMENT
            // =========================
            { path: "content", element: <ProtectedRoute><ContentManagement /></ProtectedRoute> },
            // Knowledge Base
            { path: "content/knowledge-base", element: <ProtectedRoute><KnowledgeBase /></ProtectedRoute> },
            { path: "content/knowledge-base/add", element: <ProtectedRoute><ArticleForm /></ProtectedRoute> },
            { path: "content/knowledge-base/edit/:id", element: <ProtectedRoute><ArticleForm /></ProtectedRoute> },
            // =========================
            // MASTER DATA
            // =========================
            { path: "master-data", element: <ProtectedRoute><Placeholder title="Master Data" /></ProtectedRoute> },
            // District Master
            { path: "district-master", element: <ProtectedRoute><DistrictMaster /></ProtectedRoute> },
            { path: "district-master/add", element: <ProtectedRoute><AddDistrictMapping /></ProtectedRoute> },
            { path: "district-master/edit/:id", element: <ProtectedRoute><AddDistrictMapping /></ProtectedRoute> },
            // =========================
            // PROFILE
            // =========================
            { path: "profile", element: <ProtectedRoute><Profile /></ProtectedRoute> },
            // =========================
            // CONFIGURATION
            // =========================
            // Privilege Master
            { path: "privilege-master", element: <ProtectedRoute><PrivilegeMaster /></ProtectedRoute> },
            { path: "privilege-master/add", element: <ProtectedRoute><PrivilegeForm /></ProtectedRoute> },
            { path: "privilege-master/edit/:id", element: <ProtectedRoute><PrivilegeForm /></ProtectedRoute> },
            { path: "privilege-master/:id", element: <ProtectedRoute><PrivilegeDetails /></ProtectedRoute> },
            // Role Master
            { path: "role-master", element: <ProtectedRoute><RoleMaster /></ProtectedRoute> },
            { path: "role-master/add", element: <ProtectedRoute><RoleForm /></ProtectedRoute> },
            { path: "role-master/edit/:id", element: <ProtectedRoute><RoleForm /></ProtectedRoute> },
            { path: "role-master/:id", element: <ProtectedRoute><RoleDetails /></ProtectedRoute> },
            // Permission Master
            { path: "permission-master", element: <ProtectedRoute><PermissionMaster /></ProtectedRoute> },
            { path: "permission-master/add", element: <ProtectedRoute><PermissionForm /></ProtectedRoute> },
            { path: "permission-master/edit/:id", element: <ProtectedRoute><PermissionForm /></ProtectedRoute> },
            { path: "permission-master/:id", element: <ProtectedRoute><PermissionDetails /></ProtectedRoute> },
            // Knowledge Base Category Master
            { path: "kb-category-master", element: <ProtectedRoute><KnowledgeBaseCategoryMaster /></ProtectedRoute> },
            { path: "kb-category-master/add", element: <ProtectedRoute><KnowledgeBaseCategoryForm /></ProtectedRoute> },
            { path: "kb-category-master/edit/:id", element: <ProtectedRoute><KnowledgeBaseCategoryForm /></ProtectedRoute> },
            // API Client Master
            { path: "api-client-master", element: <ProtectedRoute><ApiClientMaster /></ProtectedRoute> },
            { path: "api-client-master/add", element: <ProtectedRoute><ApiClientForm /></ProtectedRoute> },
            { path: "api-client-master/edit/:id", element: <ProtectedRoute><ApiClientForm /></ProtectedRoute> },
        ],
    },

    // =========================
    // FALLBACK
    // =========================
    { path: "*", element: <Navigate to="/login" replace /> },
], { basename: "/admin" })

const Router = () => {
    return (
        <React.Suspense fallback={<Loader />}>
            <RouterProvider router={router} />
        </React.Suspense>
    )
}

export default Router