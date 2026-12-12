import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";
import { AlertTriangle, LayoutGrid, RotateCw } from "lucide-react";
import NotFound from "@/Components/ui/CustomUi/NotFound/NotFound";
import StatusScreen, { STATUS_PRIMARY_BUTTON, STATUS_SECONDARY_BUTTON } from "./StatusScreen";

const errorMessage = (error: unknown): string => {
  if (isRouteErrorResponse(error)) return `${error.status} ${error.statusText}`;
  if (error instanceof Error) return error.message;
  return String(error);
};

/**
 * Route errorElement: a crash in a page shows this instead of React Router's
 * raw error screen. `inline` keeps the dashboard sidebar around it.
 */
const RouteErrorPage = ({ inline = false }: { inline?: boolean }) => {
  const error = useRouteError();

  // The original 404 page sets global styles, so it is only used full-page.
  if (!inline && isRouteErrorResponse(error) && error.status === 404) return <NotFound />;

  return (
    <StatusScreen
      inline={inline}
      tone="rose"
      icon={<AlertTriangle className="size-7" />}
      code="Something went wrong"
      title="This page ran into a problem"
      description="An unexpected error stopped this page from loading. Try again, and if it keeps happening, let the support team know what you were doing."
      actions={
        <>
          <Link to="/admin/overview" reloadDocument className={STATUS_SECONDARY_BUTTON}>
            <LayoutGrid className="size-4" />
            Go to Dashboard
          </Link>
          <button type="button" onClick={() => window.location.reload()} className={STATUS_PRIMARY_BUTTON}>
            <RotateCw className="size-4" />
            Try Again
          </button>
        </>
      }
    >
      {import.meta.env.DEV && (
        <pre className="mt-4 max-h-32 overflow-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-black/30 p-3 text-left text-[11px] text-rose-300">
          {errorMessage(error)}
        </pre>
      )}
    </StatusScreen>
  );
};

export default RouteErrorPage;
