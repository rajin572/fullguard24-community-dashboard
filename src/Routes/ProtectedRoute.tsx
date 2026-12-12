import { Navigate } from "react-router-dom";
import useUserData from "../hooks/useUserData";
import { hasStoredSession, SESSION_EXPIRED_PATH } from "../utils/authSession";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/** Lets only community_admin and community_user into the dashboard. */
function ProtectedRoute({ children }: ProtectedRouteProps) {
  const user = useUserData();

  if (!user) {
    // Signed in before but the token has expired → explain, else plain sign-in.
    return <Navigate to={hasStoredSession() ? SESSION_EXPIRED_PATH : "/sign-in"} replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
