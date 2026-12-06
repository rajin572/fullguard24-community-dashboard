import React from "react";
import { Car } from "lucide-react";

const VisitorHeader: React.FC = () => (
  <div className="flex items-center justify-between gap-4 pb-2">
    {/* Title & Subtitle with blue car icon */}
    <div className="flex items-start gap-3">
      <div className="p-1 text-[#2061ef] shrink-0 mt-0.5">
        <Car className="size-6 sm:size-7 stroke-[2.2]" />
      </div>
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Visitor Management &amp; Access Governance
        </h1>
        <p className="text-xs sm:text-sm text-[#9fb3cf] mt-0.5">
          Monitor gate traffic and visitor access activity.
        </p>
      </div>
    </div>
  </div>
);

export default VisitorHeader;
