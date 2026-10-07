import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import LotRegisterHeader from "@/Components/Dashboard/LotRegister/LotRegisterHeader";
import HouseholdInfoBanner from "@/Components/Dashboard/Households/HouseholdInfoBanner";
import HouseholdGrid from "@/Components/Dashboard/Households/HouseholdGrid";
import HouseholdProfileModal from "@/Components/Dashboard/Households/HouseholdProfileModal";
import HouseholdFormModal from "@/Components/Dashboard/Households/HouseholdFormModal";
import { DUMMY_HOUSEHOLDS } from "@/Components/Dashboard/Households/householdDummyData";
import { IHouseholdItem } from "@/types";
// import { useGetHouseholdsQuery } from "@/redux/features/household/householdApi";

const HouseholdsPage = () => {
  const [selectedHousehold, setSelectedHousehold] = useState<IHouseholdItem | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedForEdit, setSelectedForEdit] = useState<IHouseholdItem | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // TODO: wire to useGetHouseholdsQuery once the endpoint exists.
  // const { data, isFetching } = useGetHouseholdsQuery(
  //   { page: 1, limit: 12 },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const households = data?.data?.data ?? DUMMY_HOUSEHOLDS;

  const households = DUMMY_HOUSEHOLDS;

  const handleViewProfile = (household: IHouseholdItem) => {
    setSelectedHousehold(household);
    setIsProfileOpen(true);
  };

  const handleEditHousehold = (household: IHouseholdItem) => {
    setSelectedForEdit(household);
    setIsProfileOpen(false);
    setIsFormOpen(true);
  };

  return (
    <PageWraper className="space-y-6">
      {/* 1. Top Header with title & module tabs (Residents / Households active) */}
      <LotRegisterHeader
        activeTab="residents"
        lotCount={10}
        verificationCount={3}
      />

      {/* 2. Household Profiles & Resident Directory info banner */}
      <HouseholdInfoBanner />

      {/* 3. 3-column Grid of Household Cards */}
      <HouseholdGrid
        households={households}
        onViewProfile={handleViewProfile}
      />

      {/* 4. Full Profile Modal with 4 Tabs (Personal Info, Household & Vehicles, Work Orders, Payments & Dues) */}
      <HouseholdProfileModal
        open={isProfileOpen}
        onOpenChange={setIsProfileOpen}
        household={selectedHousehold}
        onEdit={handleEditHousehold}
      />

      {/* 5. Add / Edit Household Form Modal */}
      <HouseholdFormModal
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        household={selectedForEdit}
      />
    </PageWraper>
  );
};

export default HouseholdsPage;
