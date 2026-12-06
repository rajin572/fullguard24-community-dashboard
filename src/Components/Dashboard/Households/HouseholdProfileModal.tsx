import React, { useState } from "react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { Skeleton } from "@/Components/ui/skeleton";
import { IResidentListItem } from "@/types";
import { cn } from "@/lib/utils";
import {
  useGetResidentDetailsQuery,
  useGetResidentHouseholdsQuery,
  useGetResidentPaymentsDuesQuery,
  useGetResidentVehiclesQuery,
  useGetResidentWorkOrdersQuery,
} from "@/redux/features/resident/residentApi";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import {
  apiErrorMessage,
  formatJmd,
  lotBadge,
  residentAddress,
  residentTypeLabel,
} from "./residentDisplay";

type ProfileTab = "personal" | "household" | "work-orders" | "payments";

const TABS: { key: ProfileTab; label: string }[] = [
  { key: "personal", label: "Personal Info" },
  { key: "household", label: "Household & Vehicles" },
  { key: "work-orders", label: "Work Orders" },
  { key: "payments", label: "Payments & Dues" },
];

const ROW_CLASS = "bg-[#070c18] border border-white/5 rounded-xl p-3 flex items-center justify-between gap-3";
const GREEN = "text-[#11c186]";
const RED = "text-red-400";

/* ---------- shared tab states ---------- */

const TabLoading = ({ rows = 3 }: { rows?: number }) => (
  <div className="space-y-2 pt-1">
    {Array.from({ length: rows }).map((_, index) => (
      <Skeleton key={index} className="h-12 rounded-xl bg-white/5" />
    ))}
  </div>
);

const TabMessage = ({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "error" }) => (
  <p className={cn("py-3 text-center text-xs", tone === "error" ? RED : "text-gray-400")}>{children}</p>
);

const MoreRowsNote = ({ shown, total }: { shown: number; total: number }) =>
  total > shown ? (
    <p className="pt-1 text-[11px] text-gray-500">
      Showing {shown} of {total}
    </p>
  ) : null;

/* ---------- Tab 1: Personal Info  (GET /v1/resident/:id) ---------- */

const PersonalInfoTab = ({ residentId }: { residentId: number }) => {
  const { data, isLoading, isError, error } = useGetResidentDetailsQuery(residentId, {
    refetchOnMountOrArgChange: true,
  });

  if (isLoading) return <TabLoading rows={4} />;
  if (isError) return <TabMessage tone="error">{apiErrorMessage(error)}</TabMessage>;

  const details = data?.data;
  if (!details) return <TabMessage>No personal info found.</TabMessage>;

  const fullName = [details.user?.first_name, details.user?.last_name].filter(Boolean).join(" ");
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Full Name:", value: <span className="text-white font-medium">{fullName || "—"}</span> },
    { label: "Phone:", value: <span className="text-white font-medium">{details.user?.phone || "—"}</span> },
    {
      label: "Email:",
      value: (
        <span className="text-white text-xs truncate max-w-[280px] text-right font-medium">
          {details.user?.email || "—"}
        </span>
      ),
    },
    {
      label: "Tenure Type:",
      value: <span className="text-[#3b82f6] font-semibold">{residentTypeLabel(details.resident_type)}</span>,
    },
  ];

  return (
    <div className="space-y-3.5 pt-2 text-xs sm:text-sm">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between py-1 border-b border-white/5 gap-4">
          <span className="text-gray-400 shrink-0">{row.label}</span>
          {row.value}
        </div>
      ))}
    </div>
  );
};

/* ---------- Tab 2: Household & Vehicles  (GET /v1/households + /v1/vehicles) ---------- */

const HouseholdVehiclesTab = ({ residentId }: { residentId: number }) => {
  const args = { resident_id: residentId, per_page: MAX_PAGE_LIMIT };
  const members = useGetResidentHouseholdsQuery(args, { refetchOnMountOrArgChange: true });
  const vehicles = useGetResidentVehiclesQuery(args, { refetchOnMountOrArgChange: true });

  const memberRows = members.data?.data?.data ?? [];
  const vehicleRows = vehicles.data?.data?.data ?? [];

  return (
    <div className="space-y-4 pt-1">
      <div>
        <h4 className="text-xs text-gray-400 font-medium mb-2.5">Household Members</h4>
        {members.isLoading ? (
          <TabLoading rows={2} />
        ) : members.isError ? (
          <TabMessage tone="error">{apiErrorMessage(members.error)}</TabMessage>
        ) : memberRows.length === 0 ? (
          <TabMessage>No household members added.</TabMessage>
        ) : (
          <div className="space-y-2">
            {memberRows.map((member) => (
              <div key={member.id} className={ROW_CLASS}>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-xs sm:text-sm truncate">
                    {[member.user?.first_name, member.user?.last_name].filter(Boolean).join(" ")}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{member.household_type}</p>
                </div>
              </div>
            ))}
            <MoreRowsNote shown={memberRows.length} total={members.data?.data?.total ?? 0} />
          </div>
        )}
      </div>

      <div>
        <h4 className="text-xs text-gray-400 font-medium mb-2.5">
          Registered Vehicles (Gate Barrier Fast-Track)
        </h4>
        {vehicles.isLoading ? (
          <TabLoading rows={1} />
        ) : vehicles.isError ? (
          <TabMessage tone="error">{apiErrorMessage(vehicles.error)}</TabMessage>
        ) : vehicleRows.length === 0 ? (
          <TabMessage>No vehicles registered.</TabMessage>
        ) : (
          <div className="space-y-2">
            {vehicleRows.map((vehicle) => (
              <div key={vehicle.id} className={ROW_CLASS}>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-xs sm:text-sm truncate">
                    {vehicle.make_and_model}
                    {vehicle.color ? ` (${vehicle.color})` : ""}
                  </p>
                  <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                    Plate: {vehicle.license_plate}
                  </p>
                </div>
                {vehicle.vehicle_type && (
                  <span className={cn("font-semibold text-xs shrink-0", GREEN)}>{vehicle.vehicle_type}</span>
                )}
              </div>
            ))}
            <MoreRowsNote shown={vehicleRows.length} total={vehicles.data?.data?.total ?? 0} />
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------- Tab 3: Work Orders  (GET /v1/resident-work-orders) ---------- */

const WorkOrdersTab = ({ residentId }: { residentId: number }) => {
  const { data, isLoading, isError, error } = useGetResidentWorkOrdersQuery(
    { resident_id: residentId, per_page: MAX_PAGE_LIMIT },
    { refetchOnMountOrArgChange: true }
  );

  if (isLoading) return <TabLoading rows={2} />;
  if (isError) return <TabMessage tone="error">{apiErrorMessage(error)}</TabMessage>;

  const workOrders = data?.data?.data ?? [];
  if (workOrders.length === 0) return <TabMessage>No work orders for this resident.</TabMessage>;

  return (
    <div className="space-y-2 pt-1">
      {workOrders.map((workOrder) => (
        <div key={workOrder.id} className={cn(ROW_CLASS, "p-3.5")}>
          <div className="min-w-0">
            <p className="text-white font-semibold text-xs sm:text-sm">{workOrder.issue_title}</p>
            <p className="text-[11px] text-gray-400 mt-1">{workOrder.subtitle}</p>
          </div>
          <span
            className={cn(
              "font-semibold text-xs shrink-0",
              workOrder.status === "completed" ? GREEN : "text-amber-400"
            )}
          >
            {workOrder.status_label}
          </span>
        </div>
      ))}
      <MoreRowsNote shown={workOrders.length} total={data?.data?.total ?? 0} />
    </div>
  );
};

/* ---------- Tab 4: Payments & Dues  (GET /v1/payments-dues) ---------- */

const PaymentsDuesTab = ({ residentId }: { residentId: number }) => {
  const { data, isLoading, isError, error } = useGetResidentPaymentsDuesQuery(
    { resident_id: residentId, per_page: MAX_PAGE_LIMIT },
    { refetchOnMountOrArgChange: true }
  );

  if (isLoading) return <TabLoading rows={3} />;
  if (isError) return <TabMessage tone="error">{apiErrorMessage(error)}</TabMessage>;

  const dues = data?.data;
  if (!dues) return <TabMessage>No payment information found.</TabMessage>;

  const invoices = dues.recent_invoices?.data ?? [];

  return (
    <div className="space-y-4 pt-1">
      {/* Above the line: account summary */}
      <div className="space-y-2 text-xs sm:text-sm">
        <div className="flex items-center justify-between py-1">
          <span className="text-gray-400">Monthly Assessment:</span>
          <span className="text-white font-bold">{formatJmd(dues.monthly_assessment)}</span>
        </div>

        <div className="flex items-center justify-between py-1">
          <span className="text-gray-400">Account Standing:</span>
          <span className={cn("font-semibold", dues.account_standing?.is_paid_in_full ? GREEN : RED)}>
            {dues.account_standing?.label}
          </span>
        </div>
      </div>

      {/* Below the line: recent invoices */}
      <div className="border-t border-white/10 pt-4">
        <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Recent Invoices</h4>
        {invoices.length === 0 ? (
          <TabMessage>No invoices yet.</TabMessage>
        ) : (
          <div className="space-y-2">
            {invoices.map((invoice) => (
              <div key={invoice.id} className={ROW_CLASS}>
                <span className="text-white text-xs sm:text-sm font-medium">{invoice.title}</span>
                <span
                  className={cn(
                    "font-semibold text-xs shrink-0",
                    invoice.status === "unpaid" ? RED : GREEN
                  )}
                >
                  {invoice.amount_status_label}
                </span>
              </div>
            ))}
            <MoreRowsNote shown={invoices.length} total={dues.recent_invoices?.total ?? 0} />
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------- Modal ---------- */

interface HouseholdProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resident: IResidentListItem | null;
}

const HouseholdProfileModal: React.FC<HouseholdProfileModalProps> = ({ open, onOpenChange, resident }) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>("personal");

  if (!resident) return null;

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
            {lotBadge(resident.lot_number)}
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">{resident.name}</h2>
            <p className="text-xs text-gray-400 mt-0.5 font-normal">
              Lot {resident.lot_number} • {residentAddress(resident)}
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Top Tab Bar inside modal */}
        <div className="bg-[#070c18] border border-white/10 p-1 rounded-xl flex items-center justify-between">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer text-center",
                activeTab === tab.key ? "bg-[#2061ef] text-white shadow-sm" : "text-gray-400 hover:text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Each tab mounts (and calls its API) only when opened */}
        {open && activeTab === "personal" && <PersonalInfoTab residentId={resident.id} />}
        {open && activeTab === "household" && <HouseholdVehiclesTab residentId={resident.id} />}
        {open && activeTab === "work-orders" && <WorkOrdersTab residentId={resident.id} />}
        {open && activeTab === "payments" && <PaymentsDuesTab residentId={resident.id} />}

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
