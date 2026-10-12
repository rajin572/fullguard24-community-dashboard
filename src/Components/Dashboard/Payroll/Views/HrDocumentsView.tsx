import React, { useState } from "react";
import { Plus, FileText, Download, CheckCircle2 } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IHrDocumentItem } from "@/types";
import { DUMMY_HR_DOCUMENTS } from "../payrollDummyData";
import UploadDocumentModal from "../Modals/UploadDocumentModal";
// import { useGetHrDocumentsQuery } from "@/redux/features/payroll/payrollApi";

interface ExtendedHrDocumentItem extends IHrDocumentItem {
  uploadedBy?: string;
  expiryDate?: string;
}

const HrDocumentsView: React.FC = () => {
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // TODO: wire to useGetHrDocumentsQuery once the endpoint exists.
  /*
  const { data: hrDocsData, isFetching } = useGetHrDocumentsQuery(
    { page: 1, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );
  */

  const documentsWithMeta: ExtendedHrDocumentItem[] = DUMMY_HR_DOCUMENTS.map((doc, idx) => {
    const uploadedByList = [
      "Campbell (Treasurer)",
      "Campbell (Treasurer)",
      "Tomlinson (Admin Staff)",
      "Campbell (GM)",
      "Tomlinson (Admin Staff)",
    ];
    const expiryDateList = ["2027-03-31", "N/A", "2026-10-20", "N/A", "N/A"];

    return {
      ...doc,
      uploadedBy: uploadedByList[idx % uploadedByList.length],
      expiryDate: expiryDateList[idx % expiryDateList.length],
    };
  });

  const columns: Column<ExtendedHrDocumentItem>[] = [
    {
      header: "DOCUMENT TITLE",
      accessorKey: "title",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs font-semibold text-white",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[#00c57e] shrink-0">
            <FileText className="size-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-white hover:underline cursor-pointer">{row.title}</span>
            <span className="text-[11px] text-[#9fb3cf] font-mono font-normal">{row.fileSize}</span>
          </div>
        </div>
      ),
    },
    {
      header: "ASSOCIATED EMPLOYEE",
      accessorKey: "employeeName",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs text-slate-200",
      render: (_, row) => row.employeeName || "Community Staff",
    },
    {
      header: "CATEGORY",
      accessorKey: "category",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs text-slate-300",
      render: (_, row) => (
        <span className="bg-white/5 border border-white/10 px-2.5 py-0.5 rounded text-[11px]">
          {row.category}
        </span>
      ),
    },
    {
      header: "UPLOADED BY",
      accessorKey: "uploadedBy",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs text-[#9fb3cf]",
      render: (_, row) => row.uploadedBy,
    },
    {
      header: "UPLOAD DATE",
      accessorKey: "uploadedDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-[#9fb3cf]",
      render: (_, row) => row.uploadDate || row.uploadedDate || "—",
    },
    {
      header: "EXPIRY DATE",
      accessorKey: "expiryDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-[#9fb3cf]",
      render: (_, row) => row.expiryDate,
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs",
      render: () => (
        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase inline-flex items-center gap-1">
          <CheckCircle2 className="size-3" />
          VALID
        </span>
      ),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4 text-right",
      cellClassName: "py-4 px-4 text-right",
      render: () => (
        <button
          type="button"
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Download className="size-3 text-[#9fb3cf]" />
          <span>Download</span>
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Card (Matches Image 5) */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Community Staff HR &amp; Statutory Document Archive
          </h2>
          <p className="text-xs text-[#9fb3cf] mt-0.5">
            Contracts, National ID/TRN/NIS cards, Food Handler&apos;s Permits, Police Records, and Medical Certificates.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsUploadOpen(true)}
          className="bg-[#00c57e] hover:bg-[#059669] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-950/40 shrink-0"
        >
          <Plus className="size-4 stroke-[2.5]" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
        <ReusableTable
          data={documentsWithMeta}
          columns={columns}
          scroll={false}
          pagination={false}
          containerClassName="border-0 shadow-none bg-transparent"
          tableClassName="bg-transparent"
          headerRowClassName="border-b border-white/10 bg-[#080d19]/80"
          rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
        />
      </div>

      {/* Upload Document Modal */}
      <UploadDocumentModal
        open={isUploadOpen}
        onOpenChange={setIsUploadOpen}
      />
    </div>
  );
};

export default HrDocumentsView;
