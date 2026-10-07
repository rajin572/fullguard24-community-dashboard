import React, { useState } from "react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IHouseholdItem } from "@/types";
import { cn } from "@/lib/utils";
// import { useGetHouseholdDetailsQuery } from "@/redux/features/household/householdApi";

type ProfileTab = "personal" | "household" | "work-orders" | "payments";

interface HouseholdProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  household: IHouseholdItem | null;
  onEdit?: (household: IHouseholdItem) => void;
}

const HouseholdProfileModal: React.FC<HouseholdProfileModalProps> = ({
  open,
  onOpenChange,
  household,
  onEdit: _onEdit,
}) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>("personal");

  // TODO: wire to useGetHouseholdDetailsQuery once the endpoint exists.
  // const { data: detailResponse, isFetching } = useGetHouseholdDetailsQuery(
  //   household?._id ?? "",
  //   {
  //     skip: !open || !household?._id,
  //     refetchOnMountOrArgChange: true,
  //   }
  // );
  // const currentHousehold = detailResponse?.data ?? household;
  const currentHousehold = household;

  if (!currentHousehold) return null;

  return (
    <ReusableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[580px]"
      className="bg-[#0c1322] border border-white/10 text-white rounded-2xl shadow-2xl p-6"
      headerClassName="pb-3 border-b border-white/10"
      bodyClassName="py-4 px-0"
      title={
        <div className="flex items-center gap-3">
          <div className="bg-[#11c186]/15 border border-[#11c186]/30 text-[#11c186] font-bold text-sm px-2.5 py-1.5 rounded-lg shrink-0">
            {currentHousehold.lotNumberDisplay}
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">
              {currentHousehold.fullName}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5 font-normal">
              {currentHousehold.lotNumber} • {currentHousehold.addressDisplay}
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Top Tab Bar inside modal */}
        <div className="bg-[#070c18] border border-white/10 p-1 rounded-xl flex items-center justify-between">
          <button
            type="button"
            onClick={() => setActiveTab("personal")}
            className={cn(
              "flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer text-center",
              activeTab === "personal"
                ? "bg-[#2061ef] text-white shadow-sm"
                : "text-gray-400 hover:text-white"
            )}
          >
            Personal Info
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("household")}
            className={cn(
              "flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer text-center",
              activeTab === "household"
                ? "bg-[#2061ef] text-white shadow-sm"
                : "text-gray-400 hover:text-white"
            )}
          >
            Household &amp; Vehicles
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("work-orders")}
            className={cn(
              "flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer text-center",
              activeTab === "work-orders"
                ? "bg-[#2061ef] text-white shadow-sm"
                : "text-gray-400 hover:text-white"
            )}
          >
            Work Orders
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("payments")}
            className={cn(
              "flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer text-center",
              activeTab === "payments"
                ? "bg-[#2061ef] text-white shadow-sm"
                : "text-gray-400 hover:text-white"
            )}
          >
            Payments &amp; Dues
          </button>
        </div>

        {/* Tab 1: Personal Info */}
        {activeTab === "personal" && (
          <div className="space-y-3.5 pt-2 text-xs sm:text-sm">
            <div className="flex items-center justify-between py-1 border-b border-white/5">
              <span className="text-gray-400">Full Name:</span>
              <span className="text-white font-medium">{currentHousehold.fullName}</span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-white/5">
              <span className="text-gray-400">Phone:</span>
              <span className="text-white font-medium">{currentHousehold.phone}</span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-white/5 gap-4">
              <span className="text-gray-400 shrink-0">Email:</span>
              <span className="text-white text-xs truncate max-w-[280px] text-right font-medium">
                {currentHousehold.email}
              </span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-white/5">
              <span className="text-gray-400">Tenure Type:</span>
              <span className="text-[#3b82f6] font-semibold">
                {currentHousehold.tenure === "HOMEOWNER" ? "Homeowner" : "Tenant"}
              </span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-white/5">
              <span className="text-gray-400">RFID Tag ID:</span>
              <span className="text-[#11c186] font-mono font-semibold">
                {currentHousehold.rfidTag}
              </span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-white/5 gap-4">
              <span className="text-gray-400 shrink-0">Emergency Local Contact:</span>
              <span className="text-white font-medium text-xs sm:text-sm text-right">
                {currentHousehold.emergencyContact}
              </span>
            </div>
          </div>
        )}

        {/* Tab 2: Household & Vehicles */}
        {activeTab === "household" && (
          <div className="space-y-4 pt-1">
            {/* Household Members */}
            <div>
              <h4 className="text-xs text-gray-400 font-medium mb-2.5">
                Household Members
              </h4>
              <div className="space-y-2">
                {(currentHousehold.members && currentHousehold.members.length > 0
                  ? currentHousehold.members
                  : [
                      {
                        id: "m-1",
                        name: currentHousehold.fullName,
                        relation: "Primary Homeowner",
                        accessLevel: "Full Access" as const,
                      },
                      {
                        id: "m-2",
                        name: "Beverly Campbell",
                        relation: "Spouse",
                        accessLevel: "Full Access" as const,
                      },
                    ]
                ).map((member) => (
                  <div
                    key={member.id}
                    className="bg-[#070c18] border border-white/5 rounded-xl p-3 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-white font-semibold text-xs sm:text-sm">
                        {member.name}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        {member.relation}
                      </p>
                    </div>

                    <span className="bg-[#11c186]/15 border border-[#11c186]/30 text-[#11c186] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {member.accessLevel}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Registered Vehicles */}
            <div>
              <h4 className="text-xs text-gray-400 font-medium mb-2.5">
                Registered Vehicles (Gate Barrier Fast-Track)
              </h4>
              <div className="space-y-2">
                {(currentHousehold.vehicles && currentHousehold.vehicles.length > 0
                  ? currentHousehold.vehicles
                  : [
                      {
                        id: "v-1",
                        makeModel: "2024 Toyota Hilux (Grey)",
                        plateNumber: "9841 JK",
                        rfidTag: currentHousehold.rfidTag,
                        status: "Active" as const,
                      },
                    ]
                ).map((veh) => (
                  <div
                    key={veh.id}
                    className="bg-[#070c18] border border-white/5 rounded-xl p-3 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-white font-semibold text-xs sm:text-sm">
                        {veh.makeModel}
                      </p>
                      <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                        Plate: {veh.plateNumber} • Tag: {veh.rfidTag}
                      </p>
                    </div>

                    <span className="text-[#11c186] font-semibold text-xs">
                      {veh.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Work Orders */}
        {activeTab === "work-orders" && (
          <div className="pt-1">
            {(currentHousehold.workOrders && currentHousehold.workOrders.length > 0
              ? currentHousehold.workOrders
              : [
                  {
                    id: "wo-1",
                    title: "Perimeter hedge trimming behind boundary wall",
                    category: "Landscaping & Grounds",
                    resolutionStatus: "Resolved",
                    status: "Completed" as const,
                  },
                ]
            ).map((wo) => (
              <div
                key={wo.id}
                className="bg-[#070c18] border border-white/5 rounded-xl p-3.5 flex items-center justify-between"
              >
                <div>
                  <p className="text-white font-semibold text-xs sm:text-sm">
                    {wo.title}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-1">
                    Category: {wo.category} • {wo.resolutionStatus}
                  </p>
                </div>

                <span className="text-[#11c186] font-semibold text-xs">
                  {wo.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Payments & Dues */}
        {activeTab === "payments" && (
          <div className="space-y-4 pt-1">
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-400">Monthly Assessment:</span>
                <span className="text-white font-bold">
                  {currentHousehold.monthlyAssessment || "$15,000 JMD"}
                </span>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="text-gray-400">Account Standing:</span>
                <span className="text-[#11c186] font-semibold">
                  {currentHousehold.accountStanding || "Paid In Full"}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                Recent Invoices
              </h4>
              <div className="space-y-2">
                {(currentHousehold.invoices && currentHousehold.invoices.length > 0
                  ? currentHousehold.invoices
                  : [
                      {
                        id: "inv-1",
                        title: "September 2026 Community Dues",
                        amount: "$15,000 (Paid)",
                        status: "Paid" as const,
                      },
                    ]
                ).map((inv) => (
                  <div
                    key={inv.id}
                    className="bg-[#070c18] border border-white/5 rounded-xl p-3 flex items-center justify-between"
                  >
                    <span className="text-white text-xs sm:text-sm font-medium">
                      {inv.title}
                    </span>
                    <span className="text-[#11c186] font-semibold text-xs">
                      {inv.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 border-t border-white/10 flex justify-end">
          <Button
            type="button"
            onClick={() => onOpenChange(false)}
            className="bg-[#17233c] hover:bg-[#1f2f50] text-white border border-white/10 text-xs font-semibold px-5 py-2.5 h-auto rounded-xl cursor-pointer transition-colors shadow-sm"
          >
            Close Profile
          </Button>
        </div>
      </div>
    </ReusableModal>
  );
};

export default HouseholdProfileModal;
