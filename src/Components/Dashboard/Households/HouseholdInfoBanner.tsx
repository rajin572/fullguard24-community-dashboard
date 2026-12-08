import React from "react";
import { Button } from "@/Components/ui/button";
import { useCanManage } from "@/hooks/usePermissions";

interface HouseholdInfoBannerProps {
  onAddResident?: () => void;
}

const HouseholdInfoBanner: React.FC<HouseholdInfoBannerProps> = ({ onAddResident }) => {
  const canManage = useCanManage();
  return (
    <div className="flex flex-col justify-between gap-4 rounded-[16px] border border-[#22314a] bg-[#111a2d] p-4 shadow-xl sm:flex-row sm:items-center">
      <div>
        <h2 className="text-base font-bold leading-6 tracking-tight text-white">
          Household Profiles &amp; Resident Directory
        </h2>
        <p className="text-xs leading-normal text-[#7492b9] sm:text-[13px]">
          Detailed member rosters, authorized vehicles, emergency contacts, and active digital passes.
        </p>
      </div>

      {canManage && onAddResident && (
        <Button
          type="button"
          onClick={onAddResident}
          className="h-[38px] shrink-0 self-start rounded-[6px] bg-linear-to-r from-[#0779ba] to-[#03bad1] px-[15px] text-[13px] font-medium text-white hover:from-[#066aa1] hover:to-[#03a6ba] sm:self-auto"
        >
          + Add Resident
        </Button>
      )}
    </div>
  );
};

export default HouseholdInfoBanner;
