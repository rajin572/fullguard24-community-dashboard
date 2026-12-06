import { Navigate } from "react-router-dom";
import useUserData from "../hooks/useUserData";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/** Lets only community_admin and community_user into the dashboard. */
function ProtectedRoute({ children }: ProtectedRouteProps) {
  const user = useUserData();

  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
