import React from "react";

const HouseholdInfoBanner: React.FC = () => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-xl">
      <h2 className="text-base font-bold text-white tracking-tight">
        Household Profiles &amp; Resident Directory
      </h2>
      <p className="text-xs sm:text-sm text-[#9fb3cf] mt-1">
        Detailed member rosters, authorized vehicles, emergency contacts, and active digital passes.
      </p>
    </div>
  );
};

export default HouseholdInfoBanner;

