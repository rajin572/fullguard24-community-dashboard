import React, { useState } from "react";
import { Plus, Play } from "lucide-react";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import InvoicesTable from "./InvoicesTable";
import CreateInvoiceModal from "./CreateInvoiceModal";
import InvoiceReceiptModal from "./InvoiceReceiptModal";
import { DUMMY_INVOICES } from "../financeDummyData";
import { IInvoice } from "@/types";
import { useCanManage } from "@/hooks/usePermissions";
// import {
//   useGetInvoicesQuery,
//   useRunBatchAssessmentMutation,
// } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const InvoicesView: React.FC = () => {
  const canManage = useCanManage();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Overdue");
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<IInvoice | null>(null);
  const [isBatchConfirmOpen, setIsBatchConfirmOpen] = useState(false);

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const { data: apiData, isFetching } = useGetInvoicesQuery(
    {
      page: currentPage,
      limit: 10,
      searchTerm: searchTerm.length > 0 ? searchTerm : undefined,
      status: statusFilter !== "All" ? statusFilter : undefined,
    },
    { refetchOnMountOrArgChange: true }
  );
  const [runBatchAssessment] = useRunBatchAssessmentMutation();
  const handleRunBatch = async () => {
    await tryCatchWrapper(runBatchAssessment, undefined, {
      toastLoadingMessage: "Running batch assessment...",
      toastSuccessMessage: "Batch assessment completed successfully",
    });
    setIsBatchConfirmOpen(false);
  };
  */

  // Design-only phase fallback
  const invoices = DUMMY_INVOICES.filter((item) => {
    const matchesSearch =
      searchTerm.length === 0 ||
      item.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.residentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.lot.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "All" ||
      item.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });
  const total = invoices.length;

  const handleViewReceipt = (invoice: IInvoice) => {
    setSelectedInvoice(invoice);
    setIsReceiptOpen(true);
  };

  const handleConfirmBatch = () => {
    setIsBatchConfirmOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Search & Actions Bar */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm mb-6">
        <div className="flex-1 max-w-md">
          <ReuseSearchInput
            placeholder="Search invoice number, lot, resident..."
            setSearch={setSearchTerm}
            setPage={setCurrentPage}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="w-32">
            <ReuseFilterSelect
              placeholder="Status"
              value={statusFilter}
              onChange={(val) => {
                setStatusFilter(val);
                setCurrentPage(1);
              }}
              options={[
                { label: "All", value: "All" },
                { label: "Overdue", value: "Overdue" },
                { label: "Paid", value: "Paid" },
                { label: "Pending", value: "Pending" },
              ]}
            />
          </div>

          {canManage && (
            <Button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs h-10 px-4 rounded-xl cursor-pointer shadow-sm flex items-center gap-1.5 transition-all"
            >
              <Plus className="size-4" />
              <span>+ Create Invoice</span>
            </Button>
          )}

          {canManage && (
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsBatchConfirmOpen(true)}
              className="bg-[#11192e] border-white/10 text-slate-200 hover:bg-slate-800 hover:text-white text-xs h-10 px-4 rounded-xl cursor-pointer flex items-center gap-1.5"
            >
              <Play className="size-3.5" />
              <span>Batch Assessment Run</span>
            </Button>
          )}
        </div>
      </div>

      {/* Invoices Table */}
      <InvoicesTable
        invoices={invoices}
        onViewReceipt={handleViewReceipt}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        total={total}
      />

      {/* Create Invoice Modal */}
      <CreateInvoiceModal
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
      />

      {/* Invoice Receipt Modal */}
      <InvoiceReceiptModal
        open={isReceiptOpen}
        onOpenChange={setIsReceiptOpen}
        invoice={selectedInvoice}
      />

      {/* Batch Assessment Run Confirmation Modal */}
      <ConfirmModal
        open={isBatchConfirmOpen}
        onCancel={() => setIsBatchConfirmOpen(false)}
        currentRecord={{}}
        onConfirm={handleConfirmBatch}
        title="Execute Batch Assessment Run"
        description="Are you sure you want to generate recurring monthly maintenance assessment invoices for all 340 active community lots?"
        confirmText="Execute Batch"
        cancelText="Cancel"
        variant="warning"
      />
    </div>
  );
};

export default InvoicesView;
