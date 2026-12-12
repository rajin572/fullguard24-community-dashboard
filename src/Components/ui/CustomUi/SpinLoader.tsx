import ShieldLoader from "./ShieldLoader";

/** In-page loading state (tables, lists, modals). */
const SpinLoader = () => (
  <div className="flex h-full w-full items-center justify-center">
    <ShieldLoader size="sm" />
  </div>
);

export default SpinLoader;
