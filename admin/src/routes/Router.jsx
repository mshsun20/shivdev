import React from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import Layout from '../components/Layout';
import Loader from '../components/Loader';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicsRoute';
import PageAnimation from '../components/PageAnimation';

const Login = React.lazy(() => import('../pages/auth/Login'));
const Dashboard = React.lazy(() => import('../pages/dashboard/Dashboard'));
const ContentManagement = React.lazy(() => import('../pages/content/ContentManagement'));
const Profile = React.lazy(() => import('../pages/profile/Profile'));
const ProjectsView = React.lazy(() => import('../pages/projects/ProjectsView'));
const ProjectsDetailedView = React.lazy(() => import('../pages/projects/ProjectsDetailedView'));
const ProjectsAddEdit = React.lazy(() => import('../pages/projects/ProjectsAddEdit'));
const UsersView = React.lazy(() => import('../pages/users/UsersView'));
const UsersDetailedView = React.lazy(() => import('../pages/users/UsersDetailedView'));
const UsersAddEdit = React.lazy(() => import('../pages/users/UsersAddEdit'));
const KnowledgeBaseView = React.lazy(() => import('../pages/knowledge-base/KnowledgeBaseView'));
const KnowledgeBaseDetailedView = React.lazy(() => import('../pages/knowledge-base/KnowledgeBaseDetailedView'));
const KnowledgeBaseAddEdit = React.lazy(() => import('../pages/knowledge-base/KnowledgeBaseAddEdit'));
const DistrictMasterView = React.lazy(() => import('../pages/district/DistrictMasterView'));
const DistrictMasterDetailedView = React.lazy(() => import('../pages/district/DistrictMasterDetailedView'));
const DistrictMasterAddEdit = React.lazy(() => import('../pages/district/DistrictMasterAddEdit'));
const InquiriesView = React.lazy(() => import('../pages/inquiries/InquiriesView'));
const InquiriesDetailedView = React.lazy(() => import('../pages/inquiries/InquiriesDetailedView'));
const InquiriesAddEdit = React.lazy(() => import('../pages/inquiries/InquiriesAddEdit'));

const PrivilegeMasterView = React.lazy(() => import('../pages/configuration/privilege/PrivilegeMasterView'));
const PrivilegeMasterDetailedView = React.lazy(() => import('../pages/configuration/privilege/PrivilegeMasterDetailedView'));
const PrivilegeMasterAddEdit = React.lazy(() => import('../pages/configuration/privilege/PrivilegeMasterAddEdit'));
const RoleMasterView = React.lazy(() => import('../pages/configuration/role/RoleMasterView'));
const RoleMasterDetailedView = React.lazy(() => import('../pages/configuration/role/RoleMasterDetailedView'));
const RoleMasterAddEdit = React.lazy(() => import('../pages/configuration/role/RoleMasterAddEdit'));
const PermissionMasterView = React.lazy(() => import('../pages/configuration/permission/PermissionMasterView'));
const PermissionMasterDetailedView = React.lazy(() => import('../pages/configuration/permission/PermissionMasterDetailedView'));
const PermissionMasterAddEdit = React.lazy(() => import('../pages/configuration/permission/PermissionMasterAddEdit'));
const KnowledgeBaseCategoryMasterView = React.lazy(() => import('../pages/configuration/kb-category/KnowledgeBaseCategoryMasterView'));
const KnowledgeBaseCategoryMasterDetailedView = React.lazy(() => import('../pages/configuration/kb-category/KnowledgeBaseCategoryMasterDetailedView'));
const KnowledgeBaseCategoryMasterAddEdit = React.lazy(() => import('../pages/configuration/kb-category/KnowledgeBaseCategoryMasterAddEdit'));
const ApiClientMasterView = React.lazy(() => import('../pages/configuration/api-client/ApiClientMasterView'));
const ApiClientMasterDetailedView = React.lazy(() => import('../pages/configuration/api-client/ApiClientMasterDetailedView'));
const ApiClientMasterAddEdit = React.lazy(() => import('../pages/configuration/api-client/ApiClientMasterAddEdit'));

const previewMode = import.meta.env.DEV && import.meta.env.VITE_ADMIN_PREVIEW_MODE === 'true';
const protect = (Component) => <ProtectedRoute><PageAnimation><Component /></PageAnimation></ProtectedRoute>;
// const protect = (Component) => <ProtectedRoute><Component /></ProtectedRoute>;

const router = createBrowserRouter([
  { path: '/login', element: previewMode ? <Navigate to="/dashboard" replace /> : <PublicRoute><Login /></PublicRoute> },
  { path: '/', element: <Layout />, children: [
    { index: true, element: <Navigate to="/dashboard" replace /> },
    { path: 'dashboard', element: protect(Dashboard) },
    { path: 'content', element: protect(ContentManagement) },
    { path: 'profile', element: protect(Profile) },
    { path: 'projects', element: protect(ProjectsView) },
    { path: 'projects/add', element: protect(ProjectsAddEdit) },
    { path: 'projects/:id', element: protect(ProjectsDetailedView) },
    { path: 'projects/edit/:id', element: protect(ProjectsAddEdit) },
    { path: 'users', element: protect(UsersView) },
    { path: 'users/add', element: protect(UsersAddEdit) },
    { path: 'users/:id', element: protect(UsersDetailedView) },
    { path: 'users/edit/:id', element: protect(UsersAddEdit) },
    { path: 'content/knowledge-base', element: protect(KnowledgeBaseView) },
    { path: 'content/knowledge-base/add', element: protect(KnowledgeBaseAddEdit) },
    { path: 'content/knowledge-base/:id', element: protect(KnowledgeBaseDetailedView) },
    { path: 'content/knowledge-base/edit/:id', element: protect(KnowledgeBaseAddEdit) },
    { path: 'district-master', element: protect(DistrictMasterView) },
    { path: 'district-master/add', element: protect(DistrictMasterAddEdit) },
    { path: 'district-master/:id', element: protect(DistrictMasterDetailedView) },
    { path: 'district-master/edit/:id', element: protect(DistrictMasterAddEdit) },
    { path: 'privilege-master', element: protect(PrivilegeMasterView) },
    { path: 'privilege-master/add', element: protect(PrivilegeMasterAddEdit) },
    { path: 'privilege-master/:id', element: protect(PrivilegeMasterDetailedView) },
    { path: 'privilege-master/edit/:id', element: protect(PrivilegeMasterAddEdit) },
    { path: 'role-master', element: protect(RoleMasterView) },
    { path: 'role-master/add', element: protect(RoleMasterAddEdit) },
    { path: 'role-master/:id', element: protect(RoleMasterDetailedView) },
    { path: 'role-master/edit/:id', element: protect(RoleMasterAddEdit) },
    { path: 'permission-master', element: protect(PermissionMasterView) },
    { path: 'permission-master/add', element: protect(PermissionMasterAddEdit) },
    { path: 'permission-master/:id', element: protect(PermissionMasterDetailedView) },
    { path: 'permission-master/edit/:id', element: protect(PermissionMasterAddEdit) },
    { path: 'kb-category-master', element: protect(KnowledgeBaseCategoryMasterView) },
    { path: 'kb-category-master/add', element: protect(KnowledgeBaseCategoryMasterAddEdit) },
    { path: 'kb-category-master/:id', element: protect(KnowledgeBaseCategoryMasterDetailedView) },
    { path: 'kb-category-master/edit/:id', element: protect(KnowledgeBaseCategoryMasterAddEdit) },
    { path: 'api-client-master', element: protect(ApiClientMasterView) },
    { path: 'api-client-master/add', element: protect(ApiClientMasterAddEdit) },
    { path: 'api-client-master/:id', element: protect(ApiClientMasterDetailedView) },
    { path: 'api-client-master/edit/:id', element: protect(ApiClientMasterAddEdit) },
    { path: 'inquiries', element: protect(InquiriesView) },
    { path: 'inquiries/add', element: protect(InquiriesAddEdit) },
    { path: 'inquiries/:id', element: protect(InquiriesDetailedView) },
    { path: 'inquiries/edit/:id', element: protect(InquiriesAddEdit) },
    { path: 'master-data', element: <Navigate to="/district-master" replace /> },
  ] },
  { path: '*', element: <Navigate to="/dashboard" replace /> },
], { basename: '/admin' });

const Router = () => <React.Suspense fallback={<Loader fullScreen />}>
  <RouterProvider router={router} />
</React.Suspense>;

export default React.memo(Router);
