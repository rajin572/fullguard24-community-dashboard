import React from "react";
import { Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export type LotHeaderTab = "lot-register" | "residents" | "verifications";

interface LotRegisterHeaderProps {
  activeTab?: LotHeaderTab;
  onTabChange?: (tab: LotHeaderTab) => void;
  lotCount?: number;
  verificationCount?: number;
}

const LotRegisterHeader: React.FC<LotRegisterHeaderProps> = ({
  activeTab = "lot-register",
  onTabChange,
  lotCount = 10,
  verificationCount = 3,
}) => {
  const navigate = useNavigate();

  const handleTabClick = (tab: LotHeaderTab) => {
    onTabChange?.(tab);
    if (tab === "lot-register") {
      navigate("/admin/residents-lots");
    } else if (tab === "residents") {
      navigate("/admin/residents-lots/residents");
    } else if (tab === "verifications") {
      navigate("/admin/residents-lots/verifications");
    }
  };

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-2">
      {/* Title & Subtitle with green icon */}
      <div className="flex items-start gap-3">
        <div className="p-1 text-[#11c186] shrink-0 mt-0.5">
          <Building2 className="size-6 sm:size-7 stroke-[2.2]" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Resident &amp; Lot Management Registry
          </h1>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-0.5">
            Phoenix Park Village 1 Master Register • 340 Units, Resident Profiles &amp; Onboarding Verification Workflow
          </p>
        </div>
      </div>

      {/* Top Module Tabs */}
      <div className="flex items-center gap-1.5 self-start xl:self-auto bg-[#0a101f]/80 p-1 rounded-xl border border-white/5">
        <button
          type="button"
          onClick={() => handleTabClick("lot-register")}
          className={cn(
            "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer",
            activeTab === "lot-register"
              ? "bg-[#2061ef] text-white shadow-md"
              : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
          )}
        >
          Lot Register ({lotCount})
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("residents")}
          className={cn(
            "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
            activeTab === "residents"
              ? "bg-[#2061ef] text-white shadow-md"
              : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
          )}
        >
          Residents / Households
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("verifications")}
          className={cn(
            "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 cursor-pointer",
            activeTab === "verifications"
              ? "bg-[#2061ef] text-white shadow-md"
              : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
          )}
        >
          <span>Verification Requests</span>
          <span className="size-4.5 rounded-full bg-[#ffa500] text-black font-bold text-[10px] flex items-center justify-center shrink-0">
            {verificationCount}
          </span>
        </button>
      </div>
    </div>
  );
};

export default LotRegisterHeader;

