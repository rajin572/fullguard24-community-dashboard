import React from "react";
import { Users } from "lucide-react";

const VerificationInfoBanner: React.FC = () => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 shadow-sm mb-6">
      <div className="text-[#ffa500] shrink-0 mt-0.5">
        <Users className="size-5 sm:size-6" />
      </div>
      <div>
        <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
          Resident Identity &amp; Deed Verification Workflow
        </h2>
        <p className="text-xs sm:text-sm text-[#9fb3cf] mt-0.5">
          Review submitted National IDs, deed certificates, lease agreements, and issue gate passes.
        </p>
      </div>
    </div>
  );
};

export default VerificationInfoBanner;

