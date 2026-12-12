import {
  createBrowserRouter,
  RouteObject,
  useNavigate,
} from "react-router-dom";
import DashboardLayout from "@/Components/Layout/DashboardLayout";
import { routeGenerator } from "@/utils/routesGenerator";
import { adminRoutes } from "./admin.route";
import { useEffect } from "react";
import Loading from "@/Components/ui/CustomUi/Loading";
import SignIn from "@/pages/Auth/SignIn";
import ForgotPassword from "@/pages/Auth/ForgetPassword";
import OTPVerify from "@/pages/Auth/OtpPage";
import UpdatePassword from "@/pages/Auth/UpdatePassword";
import NotFound from "@/Components/ui/CustomUi/NotFound/NotFound";
import RouteErrorPage from "@/Components/Shared/RouteErrorPage";
import SessionExpired from "@/pages/Auth/SessionExpired";
import { SESSION_EXPIRED_PATH } from "@/utils/authSession";
// import useUserData from "@/hooks/useUserData";
import ProtectedRoute from "./ProtectedRoute";

// eslint-disable-next-line react-refresh/only-export-components
function AuthRedirect() {
  // const user = useUserData();
  const navigate = useNavigate();

  useEffect(() => {
    // if (user && user.role === "admin") {
    //   navigate(`/${user.role}/overview`, {
    //     replace: true,
    //   });
    // } else {
    //   navigate("/sign-in", { replace: true });
    // }
    navigate("/admin/overview", { replace: true });
  }, [navigate]);

  // Optionally display a loading indicator
  return <Loading />;
}

// Define routes with TypeScript types
const router: RouteObject[] = [
  {
    path: "/",
    index: true, // This applies to the exact path "/"
    element: <AuthRedirect />,
  },
  {
    path: "/dashboard",
    index: true, // This applies to the exact path "/"
    element: <AuthRedirect />,
  },
  {
    path: "/admin/dashboard",
    index: true, // This applies to the exact path "/"
    element: <AuthRedirect />,
  },
  {
    path: "/overview",
    index: true, // This applies to the exact path "/"
    element: <AuthRedirect />,
  },
  {
    path: "/admin",
    index: true, // This applies to the exact path "/"
    element: <AuthRedirect />,
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    // A crash inside a page keeps the sidebar and shows the error in its place.
    children: routeGenerator(adminRoutes).map((route) => ({
      ...route,
      errorElement: <RouteErrorPage inline />,
    })),
  },
  {
    path: "sign-in",
    element: <SignIn />,
  },
  {
    path: "forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "forgot-password/otp-verify",
    element: <OTPVerify />,
  },
  {
    path: "update-password",
    element: <UpdatePassword />,
  },
  {
    path: SESSION_EXPIRED_PATH,
    element: <SessionExpired />,
  },
  // {
  //   path: "password-reset-success",
  //   element: <PasswordResetSuccess />,
  // },
  {
    path: "*", // Catch-all for undefined routes
    element: <NotFound />,
  },
];

// Create the router using createBrowserRouter
// The pathless parent catches errors outside the dashboard pages (layout, auth pages).
const routes = createBrowserRouter([{ errorElement: <RouteErrorPage />, children: router }]);

export default routes;
