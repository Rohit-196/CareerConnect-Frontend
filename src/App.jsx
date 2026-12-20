import { lazy, Suspense, useEffect } from "react";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  ScrollRestoration,
} from "react-router-dom";

// Landing page stays eager so the first paint has no loading flash.
import Home from "./components/Home";

import ProtectedRoute from "./components/admin/ProtectedRoute";
import StudentProtectedRoute from "./components/StudentProtectedRoute";
import { hideSplash } from "@/lib/splash";
import { RouteErrorFallback } from "./components/ErrorFallback";

// Everything else loads on demand, one chunk per page.
const Login = lazy(() => import("./components/Auth/Login"));
const Signup = lazy(() => import("./components/Auth/Signup"));
const Jobs = lazy(() => import("./components/Jobs"));
const Browse = lazy(() => import("./components/Browse"));
const Profile = lazy(() => import("./components/Profile"));
const AppliedJobs = lazy(() => import("./components/AppliedJobs"));
const JobDescription = lazy(() => import("./components/JobDescription"));

const Companies = lazy(() => import("./components/admin/Companies"));
const CompaniesCreate = lazy(() => import("./components/admin/CompaniesCreate"));
const CompanySetup = lazy(() => import("./components/admin/CompanySetup"));
const AdminJobs = lazy(() => import("./components/admin/AdminJobs"));
const PostAdminJob = lazy(() => import("./components/admin/PostAdminJob"));
const Applicants = lazy(() => import("./components/admin/Applicants"));

const PageLoader = () => (
  <div role="status" aria-live="polite" className="fixed inset-x-0 top-0 z-50">
    <div className="h-0.5 w-full animate-pulse bg-primary" />
    <span className="sr-only">Loading page</span>
  </div>
);

// New pages open at the top; Back/Forward restore the previous scroll position.
const RootLayout = () => (
  <>
    <Outlet />
    <ScrollRestoration />
  </>
);

const appRouter = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/jobs", element: <Jobs /> },
      { path: "/jobs/description/:id", element: <JobDescription /> },
      { path: "/browse", element: <Browse /> },
      {
        path: "/profile",
        element: <StudentProtectedRoute><Profile /></StudentProtectedRoute>,
      },
      {
        path: "/applied-jobs",
        element: <StudentProtectedRoute><AppliedJobs /></StudentProtectedRoute>,
      },
      {
        path: "/admin/companies",
        element: <ProtectedRoute><Companies /></ProtectedRoute>,
      },
      {
        path: "/admin/companies/create",
        element: <ProtectedRoute><CompaniesCreate /></ProtectedRoute>,
      },
      {
        path: "/admin/companies/:id",
        element: <ProtectedRoute><CompanySetup /></ProtectedRoute>,
      },
      {
        path: "/admin/jobs",
        element: <ProtectedRoute><AdminJobs /></ProtectedRoute>,
      },
      {
        path: "/admin/job/create",
        element: <ProtectedRoute><PostAdminJob /></ProtectedRoute>,
      },
      {
        path: "/admin/jobs/:id/applicants",
        element: <ProtectedRoute><Applicants /></ProtectedRoute>,
      },
    ],
  },
]);

// Sits next to the router inside <Suspense>. React only runs its effect once the
// first page (including a lazy-loaded one) is ready, which is when the splash
// screen from index.html should fade out. It never waits for API requests.
const SplashRemover = () => {
  useEffect(() => {
    hideSplash();
  }, []);

  return null;
};

const App = () => (
  <Suspense fallback={<PageLoader />}>
    <RouterProvider router={appRouter} />
    <SplashRemover />
  </Suspense>
);

export default App;