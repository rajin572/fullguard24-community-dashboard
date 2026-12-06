import React from "react";
import HouseholdCard from "./HouseholdCard";
import { IResidentListItem } from "@/types";

interface HouseholdGridProps {
  households: IResidentListItem[];
  onViewProfile: (household: IResidentListItem) => void;
}

const HouseholdGrid: React.FC<HouseholdGridProps> = ({
  households,
  onViewProfile,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {households.map((household) => (
        <HouseholdCard
          key={household.id}
          household={household}
          onViewProfile={onViewProfile}
        />
      ))}
    </div>
  );
};

export default HouseholdGrid;

