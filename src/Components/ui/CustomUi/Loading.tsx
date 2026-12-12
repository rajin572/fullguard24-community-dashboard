import { BrandBackdrop, BrandLogo } from "@/Components/Shared/BrandScreen";
import ShieldLoader from "./ShieldLoader";

/** Full-screen branded loader shown while the app starts and the session is checked. */
const Loading = ({ message = "Securing your session..." }: { message?: string }) => (
  <BrandBackdrop>
    <div className="relative flex flex-col items-center gap-10 px-4">
      <BrandLogo />
      <ShieldLoader size="lg" label={message} />
    </div>
  </BrandBackdrop>
);

export default Loading;
