import React, { useMemo, useState } from "react";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import { ISalaryAuditTrailItem } from "@/types";
import { DUMMY_SALARY_AUDIT_TRAIL } from "../payrollDummyData";
import PayrollSectionHeader from "../shared/PayrollSectionHeader";
import PayrollTableCard from "../shared/PayrollTableCard";
// TODO: payrollApi has no audit trail endpoint yet. Add one, e.g.
//   getSalaryAuditTrail: builder.query({ query: (params) => ({ url: "/admin/payroll/audit-trail", method: "GET", params }) })
// and export useGetSalaryAuditTrailQuery, then uncomment below.
// import { useGetSalaryAuditTrailQuery } from "@/redux/features/payroll/payrollApi";

/** Rates arrive either as numbers (with rateType) or as preformatted strings. */
const formatRate = (rate: string | number | undefined, rateType?: string) => {
  if (rate === undefined || rate === "") return "—";
  if (typeof rate === "number") return `$${rate.toLocaleString("en-US")} ${rateType === "Hourly" ? "/ hr" : "/ mo"}`;
  return rate;
};

const AuditTrailView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  /*
  const { data: auditData, isFetching } = useGetSalaryAuditTrailQuery(
    { page: 1, limit: 20, searchTerm },
    { refetchOnMountOrArgChange: true }
  );
  const auditTrail = auditData?.data?.data ?? [];
  */

  // Local search over the dummy rows; the API version above filters on the server.
  const auditTrail = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return DUMMY_SALARY_AUDIT_TRAIL;
    return DUMMY_SALARY_AUDIT_TRAIL.filter((item) =>
      [item.employeeName, item.changeType, item.approvedBy, item.authorizedBy, item.reason, item.justification]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term))
    );
  }, [searchTerm]);

  const columns: Column<ISalaryAuditTrailItem>[] = [
    {
      header: "Staff Member",
      accessorKey: "employeeName",
      width: 170,
      render: (value) => (
        <span className="text-[10px] font-semibold text-[#f5f7fb]">{value || "Marsha Campbell"}</span>
      ),
    },
    {
      header: "Effective Date",
      accessorKey: "effectiveDate",
      width: 110,
      render: (value) => <span className="text-[9.6px] text-[#8c99ad]">{value}</span>,
    },
    {
      header: "Previous Rate",
      accessorKey: "previousRate",
      width: 130,
      render: (_, row) => <span className="text-[9.6px] text-[#94a1b5]">{formatRate(row.previousRate, row.rateType)}</span>,
    },
    {
      header: "New Rate",
      accessorKey: "newRate",
      width: 130,
      render: (_, row) => (
        <span className="text-[9.6px] font-semibold text-[#00dca1]">
          {formatRate(row.newRate ?? row.newCommittedRate, row.rateType)}
        </span>
      ),
    },
    {
      header: "Change Reason",
      accessorKey: "justification",
      cellClassName: "whitespace-normal! py-[10px]",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-[9.6px] font-semibold leading-[12px] text-white">{row.changeType || "Contract Rate"}</span>
          <span className="mt-[3px] text-[8.2px] leading-[11px] text-[#6f7e96]">{row.reason || row.justification || "—"}</span>
        </div>
      ),
    },
    {
      header: "Authorizing Official",
      accessorKey: "authorizedBy",
      width: 190,
      render: (_, row) => (
        <span className="text-[9.6px] font-semibold text-[#b0a9ff]">
          {row.approvedBy || row.authorizedBy || "Board of Directors"}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-[17px]">
      <PayrollSectionHeader
        title="Compensation & Employment Audit Trail"
        subtitle="Immutable history of salary changes, contract rates, and the officials who authorized them"
        action={
          <ReuseSearchInput
            placeholder="Search by staff, approver, or change type..."
            setSearch={setSearchTerm}
            className="w-full sm:w-[300px]"
            iconClassName="left-[13px] size-3 text-[#5a708e]"
            inputClassName="h-[31px] sm:h-[31px] rounded-[7px] border-[#2e405c] bg-[#050a1c] pl-[33px] text-[10px]! text-white placeholder:text-[#82848d] focus-visible:ring-0 focus-visible:border-[#00a878]"
          />
        }
      />

      <PayrollTableCard
        data={auditTrail}
        columns={columns}
        variant="striped"
        rowClassName="border-[#202c42]"
        rowHeightClassName="h-[53px]"
      />
    </div>
  );
};

export default AuditTrailView;
