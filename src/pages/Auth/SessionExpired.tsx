import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, LogIn } from "lucide-react";
import StatusScreen, { STATUS_PRIMARY_BUTTON } from "@/Components/Shared/StatusScreen";
import { clearSession } from "@/utils/authSession";

/** Shown when the access token has expired or the API answers 401. */
const SessionExpired = () => {
  // Drop whatever is left of the old session (stored user, stale cookies).
  useEffect(() => {
    clearSession();
  }, []);

  return (
    <StatusScreen
      tone="amber"
      icon={<Clock className="size-7" />}
      code="Session expired"
      title="You've been signed out"
      description="For your security, your session ended after a period of time. Sign in again to pick up where you left off."
      actions={
        <Link to="/sign-in" replace className={STATUS_PRIMARY_BUTTON}>
          <LogIn className="size-4" />
          Sign In Again
        </Link>
      }
    />
  );
};

export default SessionExpired;
