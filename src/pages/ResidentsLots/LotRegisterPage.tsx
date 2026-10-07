import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import LotRegisterHeader, { LotHeaderTab } from "@/Components/Dashboard/LotRegister/LotRegisterHeader";
import LotRegisterFilters, { LotFilterPill } from "@/Components/Dashboard/LotRegister/LotRegisterFilters";
import LotRegisterTable from "@/Components/Dashboard/LotRegister/LotRegisterTable";
import LotDetailDrawer from "@/Components/Dashboard/LotRegister/LotDetailDrawer";
import LotFormModal from "@/Components/Dashboard/LotRegister/LotFormModal";
import { DUMMY_LOTS } from "@/Components/Dashboard/LotRegister/lotDummyData";
import { ILotItem } from "@/types";
// import { useGetLotsQuery } from "@/redux/features/lot/lotApi";

const LotRegisterPage = () => {
  const [, setSearch] = useState("");
  const [phase, setPhase] = useState("all");
  const [activePill, setActivePill] = useState<LotFilterPill>("all");
  const [headerTab, setHeaderTab] = useState<LotHeaderTab>("lot-register");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  // Drawer & Modal state
  const [selectedLotForDetail, setSelectedLotForDetail] = useState<ILotItem | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedLotForEdit, setSelectedLotForEdit] = useState<ILotItem | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // TODO: wire to useGetLotsQuery once the endpoint exists.
  // const { data, isFetching } = useGetLotsQuery(
  //   {
  //     page: currentPage,
  //     limit,
  //     searchTerm: search.length > 0 ? search : undefined,
  //     phase: phase === "all" ? undefined : phase,
  //     status: activePill === "all" ? undefined : activePill,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const lots = data?.data?.data ?? DUMMY_LOTS;
  // const total = data?.data?.meta?.total ?? DUMMY_LOTS.length;

  const lots = DUMMY_LOTS;
  const total = DUMMY_LOTS.length;

  const handleViewLot = (lot: ILotItem) => {
    setSelectedLotForDetail(lot);
    setIsDetailOpen(true);
  };

  const handleEditLot = (lot: ILotItem) => {
    setSelectedLotForEdit(lot);
    setIsFormOpen(true);
  };

  const handleAddLot = () => {
    setSelectedLotForEdit(null);
    setIsFormOpen(true);
  };

  return (
    <PageWraper className="space-y-6">
      {/* 1. Header with Title & Top Module Tabs */}
      <LotRegisterHeader
        activeTab={headerTab}
        onTabChange={setHeaderTab}
        lotCount={10}
        verificationCount={3}
      />

      {/* 2. Search, Phase Dropdown, + Add Lot button & Secondary Filter Pills */}
      <LotRegisterFilters
        onSearchChange={setSearch}
        phase={phase}
        onPhaseChange={setPhase}
        activePill={activePill}
        onPillChange={setActivePill}
        onAddClick={handleAddLot}
        totalLotsCount={10}
        pendingCount={3}
        arrearsCount={2}
      />

      {/* 3. ReusableTable with the 6 Registered Lots */}
      <LotRegisterTable
        data={lots}
        onView={handleViewLot}
        onEdit={handleEditLot}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
      />

      {/* 4. Lot Detail Drawer (Slide-over) */}
      <LotDetailDrawer
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        lot={selectedLotForDetail}
      />

      {/* 5. Add / Edit Lot Record Modal */}
      <LotFormModal
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        lot={selectedLotForEdit}
      />
    </PageWraper>
  );
};

export default LotRegisterPage;

