import React from "react";
import { Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import useUserData from "@/hooks/useUserData";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import { useGetPendingVerificationsQuery } from "@/redux/features/verification/verificationApi";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import usePermissions from "@/hooks/usePermissions";

export type ResidentsHeaderTab = "households" | "verifications";

interface ResidentsHeaderProps {
  activeTab?: ResidentsHeaderTab;
}

const ResidentsHeader: React.FC<ResidentsHeaderProps> = ({
  activeTab = "households",
}) => {
  const navigate = useNavigate();
  const { canViewPath } = usePermissions();
  const communityId = useUserData()?.communityId ?? null;

  // Same args as the Verification Requests page's first page, so RTK Query
  // shares one request there. `total` is the pending count.
  const { data } = useGetPendingVerificationsQuery(
    { page: 1, per_page: MAX_PAGE_LIMIT },
    { skip: communityId == null }
  );
  const verificationCount = data?.data?.total ?? 0;

  // Community name from /auth/me; only community_admin accounts have it.
  const { data: me } = useGetMeQuery(undefined, { skip: communityId == null });
  const communityName = me?.data?.community?.name;

  const handleTabClick = (tab: ResidentsHeaderTab) => {
    navigate(`/admin/residents/${tab}`);
  };

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-2">
      {/* Title & Subtitle with green icon */}
      <div className="flex items-start gap-3">
        <div className="p-1 text-[#11c186] shrink-0 mt-0.5">
          <Users className="size-6 sm:size-7 stroke-[2.2]" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Resident Management Registry
          </h1>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-0.5">
            {communityName ? `${communityName} • ` : ""}Resident Profiles, Households &amp; Onboarding Verification Workflow
          </p>
        </div>
      </div>

      {/* Top Module Tabs */}
      <div className="flex items-center gap-1.5 self-start xl:self-auto bg-[#0a101f]/80 p-1 rounded-xl border border-white/5">
        {canViewPath("residents/households") && (
          <button
            type="button"
            onClick={() => handleTabClick("households")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
              activeTab === "households"
                ? "bg-[#2061ef] text-white shadow-md"
                : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
            )}
          >
            Residents / Households
          </button>
        )}

        {canViewPath("residents/verifications") && (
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
            {verificationCount > 0 && (
              <span className="min-w-4.5 h-4.5 px-1 rounded-full bg-[#ffa500] text-black font-bold text-[10px] flex items-center justify-center shrink-0">
                {verificationCount}
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default ResidentsHeader;
