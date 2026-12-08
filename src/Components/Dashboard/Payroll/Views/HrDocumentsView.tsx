import React, { useState } from "react";
import { FileText, Plus } from "lucide-react";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IHrDocumentItem } from "@/types";
import { cn } from "@/lib/utils";
import { DUMMY_HR_DOCUMENTS } from "../payrollDummyData";
import UploadDocumentModal from "../Modals/UploadDocumentModal";
import PayrollSectionHeader from "../shared/PayrollSectionHeader";
import PayrollTableCard from "../shared/PayrollTableCard";
import PayrollTag, { statusTagVariant } from "../shared/PayrollTag";
import { PAYROLL_DARK_BUTTON_CLASS, PAYROLL_PRIMARY_BUTTON_CLASS } from "../shared/payrollStyles";
import { useCanManage } from "@/hooks/usePermissions";
// import { useGetHrDocumentsQuery } from "@/redux/features/payroll/payrollApi";

const HrDocumentsView: React.FC = () => {
  const canManage = useCanManage();
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // TODO: replace DUMMY_HR_DOCUMENTS once the HR documents endpoint is live.
  /*
  const { data: hrDocsData, isFetching } = useGetHrDocumentsQuery(
    { page: 1, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );
  const documents = hrDocsData?.data?.data ?? [];
  */
  const documents = DUMMY_HR_DOCUMENTS;

  const handleDownload = (row: IHrDocumentItem) => {
    // The API returns a signed file URL in downloadUrl; open it in a new tab to download.
    if (row.downloadUrl && row.downloadUrl !== "#") {
      window.open(row.downloadUrl, "_blank", "noopener,noreferrer");
    }
  };

  const columns: Column<IHrDocumentItem>[] = [
    {
      header: "Document Title",
      accessorKey: "title",
      render: (_, row) => (
        <div className="flex items-center gap-[10px]">
          <FileText className="size-[14px] shrink-0 text-[#00d1e9]" />
          <div className="flex min-w-0 flex-col">
            <span className="text-[10px] font-semibold leading-[12px] text-white">{row.title}</span>
            <span className="mt-[3px] text-[8.7px] leading-[10px] text-[#6f7c93]">{row.fileSize}</span>
          </div>
        </div>
      ),
    },
    {
      header: "Associated Employee",
      accessorKey: "employeeName",
      width: 170,
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-[9.9px] font-semibold leading-[12px] text-[#f5f7fb]">
            {row.employeeName || "Community Staff"}
          </span>
          <span className="mt-[3px] text-[8.2px] leading-[10px] text-[#637189]">{row.employeeId}</span>
        </div>
      ),
    },
    {
      header: "Category",
      accessorKey: "category",
      width: 121,
      render: (value) => <span className="text-[9.9px] text-[#94a1b5]">{value}</span>,
    },
    {
      header: "Uploaded By",
      accessorKey: "uploadedBy",
      width: 165,
      render: (value) => <span className="text-[9.9px] text-[#94a1b5]">{value || "—"}</span>,
    },
    {
      header: "Upload Date",
      accessorKey: "uploadDate",
      width: 85,
      render: (_, row) => <span className="text-[9.6px] text-[#8c99ad]">{row.uploadDate || row.uploadedDate || "—"}</span>,
    },
    {
      header: "Expiry Date",
      accessorKey: "expiryDate",
      width: 83,
      render: (value) => <span className="text-[9.6px] text-[#8390a4]">{value || "N/A"}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 64,
      render: (value) => (
        <PayrollTag variant={statusTagVariant(value || "VALID")} className="h-[15px] px-[5px] text-[8.2px]">
          {String(value || "VALID").toUpperCase()}
        </PayrollTag>
      ),
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: 82,
      render: (_, row) => (
        <button
          type="button"
          onClick={() => handleDownload(row)}
          className={cn(PAYROLL_DARK_BUTTON_CLASS, "h-[27px] border-[#2b3b54] px-[12px] text-[9px] font-semibold")}
        >
          Download
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-[17px]">
      <PayrollSectionHeader
        title="Community Staff HR & Statutory Document Archive"
        subtitle="Contracts, National ID/TRN/NIS copies, medical certificates, and police records"
        action={
          canManage && (
            <button
              type="button"
              onClick={() => setIsUploadOpen(true)}
              className={cn(PAYROLL_PRIMARY_BUTTON_CLASS, "h-[29px] gap-[9px] bg-[#00aa7c] px-[16px] text-[12px]")}
            >
              <Plus className="size-4 stroke-[2.5]" />
              Upload Document
            </button>
          )
        }
      />

      <PayrollTableCard
        data={documents}
        columns={columns}
        variant="striped"
        className="rounded-[14px]"
        headClassName="whitespace-nowrap"
        rowClassName="border-[#202c42]"
        rowHeightClassName="h-[53px]"
      />

      <UploadDocumentModal open={isUploadOpen} onOpenChange={setIsUploadOpen} />
    </div>
  );
};

export default HrDocumentsView;
