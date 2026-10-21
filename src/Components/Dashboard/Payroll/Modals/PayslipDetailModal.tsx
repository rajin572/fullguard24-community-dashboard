import React from "react";
import { Printer, Download, X } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { IPayslipItem } from "@/types";

interface PayslipDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payslip: IPayslipItem | null;
}

const PayslipDetailModal: React.FC<PayslipDetailModalProps> = ({
  open,
  onOpenChange,
  payslip,
}) => {
  if (!payslip) return null;

  const grossAmount = payslip.grossEarnings ?? payslip.grossPay ?? 265000;
  const basicWage = payslip.basicSalary ?? 240000;
  const allowances = payslip.allowances ?? 25000;
  const deductionsAmount = payslip.employeeDeductions ?? payslip.totalDeductions ?? 52045;
  const paye = payslip.payeTax ?? 33011;
  const nis = payslip.nisDeduction ?? 7950;
  const nht = payslip.nhtDeduction ?? 5300;
  const edTax = payslip.edTaxDeduction ?? 5784;
  const netAmount = payslip.netDisbursed ?? payslip.netPay ?? 212955;

  const employerNis = payslip.employerNis ?? 7950;
  const employerNht = payslip.employerNht ?? 7950;
  const employerEdTax = payslip.employerEdTax ?? 9275;
  const employerHeart = payslip.employerHeart ?? 7950;
  const totalEmployerLiability = payslip.totalEmployerLiability ?? 33125;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title=""
      className="bg-[#0c1322] border-white/10 text-white max-w-3xl sm:max-w-4xl p-6 sm:p-7 rounded-2xl max-h-[92vh]"
      showCloseButton={false}
      headerClassName="hidden"
      bodyClassName="py-0 px-0 overflow-y-auto"
    >
      <div className="flex flex-col gap-5">
        {/* Top Action Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold tracking-wider uppercase">
              OFFICIAL COMMUNITY STAFF PAYSLIP
            </span>
            <span className="text-xs text-[#9fb3cf]">Tax Year 2026</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="size-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              className="bg-[#00c57e] hover:bg-[#059669] text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Download className="size-3.5" />
              <span>PDF</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-300 text-xs px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <X className="size-3.5" />
              <span>Close</span>
            </button>
          </div>
        </div>

        {/* Payslip Card Outer Border */}
        <div className="bg-[#080d19] border border-white/10 rounded-2xl p-5 space-y-5">
          {/* Company & Pay Period Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-start gap-3">
              <div className="size-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[#00c57e] font-extrabold text-sm flex items-center justify-center shrink-0">
                PPV1
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Phoenix Park Village 1 Community Corporation
                </h3>
                <p className="text-[11px] text-[#9fb3cf] mt-0.5">
                  TRN: 002-841-992 • St. Catherine, Jamaica
                </p>
                <p className="text-[10px] text-emerald-400 font-medium mt-0.5">
                  Community-Employed Staff Payroll • Direct Employer
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right text-xs space-y-0.5 shrink-0">
              <p className="text-[#9fb3cf]">
                Pay Period:{" "}
                <span className="text-white font-medium">
                  {payslip.periodLabel || "October 2026 Monthly (Oct 01 – Oct 31, 2026)"}
                </span>
              </p>
              <p className="text-[#9fb3cf]">
                Payment Date:{" "}
                <span className="text-white font-mono font-medium">
                  {payslip.paymentDate || "2026-10-31"}
                </span>
              </p>
              <p className="text-[#9fb3cf]">
                Frequency:{" "}
                <span className="text-white font-semibold uppercase">
                  {payslip.frequency || "MONTHLY"}
                </span>
              </p>
            </div>
          </div>

          {/* Employee Info Box (4 Columns) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0c1322] p-3.5 rounded-xl border border-white/5 text-xs">
            <div>
              <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">Employee Name</span>
              <span className="text-white font-semibold block mt-0.5">{payslip.employeeName}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">Employee ID / Position</span>
              <span className="text-cyan-400 font-mono font-semibold block mt-0.5">{payslip.employeeId}</span>
              <span className="text-[11px] text-[#9fb3cf] block">{payslip.employeePosition || "Staff"}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">TRN Number</span>
              <span className="text-white font-mono font-medium block mt-0.5">{payslip.trn || "134-882-901"}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">NIS Number</span>
              <span className="text-white font-mono font-medium block mt-0.5">{payslip.nis || "C8492019"}</span>
            </div>
          </div>

          {/* 2-Column: Gross Earnings vs Employee Deductions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Earnings */}
            <div className="bg-[#0c1322] p-4 rounded-xl border border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-white uppercase tracking-wider block border-b border-white/5 pb-2">
                  GROSS EARNINGS
                </span>
                <div className="space-y-2 mt-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#9fb3cf]">Basic Wage / Salary</span>
                    <span className="text-white font-mono font-medium">
                      ${basicWage.toLocaleString("en-US")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#9fb3cf]">Taxable Allowances</span>
                    <span className="text-emerald-400 font-mono font-medium">
                      +${allowances.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-3 mt-4 flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase">Total Gross Pay</span>
                <span className="text-sm font-extrabold text-[#00c57e] font-mono">
                  ${grossAmount.toLocaleString("en-US")} JMD
                </span>
              </div>
            </div>

            {/* Deductions */}
            <div className="bg-[#0c1322] p-4 rounded-xl border border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider block border-b border-white/5 pb-2">
                  EMPLOYEE DEDUCTIONS
                </span>
                <div className="space-y-2 mt-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#9fb3cf]">PAYE (Income Tax)</span>
                    <span className="text-rose-400 font-mono font-medium">
                      {paye > 0 ? `-$${paye.toLocaleString("en-US")}` : "$0"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#9fb3cf]">NIS (National Insurance - 3%)</span>
                    <span className="text-rose-400 font-mono font-medium">
                      -${nis.toLocaleString("en-US")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#9fb3cf]">NHT (Housing Trust - 2%)</span>
                    <span className="text-rose-400 font-mono font-medium">
                      -${nht.toLocaleString("en-US")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#9fb3cf]">Education Tax (2.25%)</span>
                    <span className="text-rose-400 font-mono font-medium">
                      -${edTax.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-3 mt-4 flex items-center justify-between">
                <span className="text-xs font-bold text-rose-400 uppercase">Total Deductions</span>
                <span className="text-sm font-extrabold text-rose-400 font-mono">
                  -${deductionsAmount.toLocaleString("en-US")} JMD
                </span>
              </div>
            </div>
          </div>

          {/* Net Take-Home Highlight Banner */}
          <div className="bg-[#0c1322] border border-emerald-500/30 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs text-[#00c57e] font-bold tracking-wider uppercase block">
                NET TAKE-HOME SALARY (DISBURSED TO BANK ACCOUNT)
              </span>
              <span className="text-[11px] text-[#9fb3cf] mt-0.5 block">
                Transferred via ACH Direct Deposit to Employee Commercial Bank Account
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#00c57e] font-mono">
                ${netAmount.toLocaleString("en-US")}
              </span>
              <span className="text-xs text-emerald-300 font-medium">JMD Net</span>
            </div>
          </div>

          {/* Employer Statutory Contributions */}
          <div className="bg-[#0c1322] p-4 rounded-xl border border-white/5 space-y-3">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                EMPLOYER STATUTORY CONTRIBUTIONS (PAID BY COMMUNITY CORPORATION — DOES NOT REDUCE EMPLOYEE NET PAY)
              </span>
              <span className="text-[10px] text-cyan-400 uppercase font-semibold">
                TAJ Remittance Schedule
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="text-[#9fb3cf] block">Employer NIS (3%):</span>
                <span className="text-white font-mono font-medium mt-0.5 block">
                  ${employerNis.toLocaleString("en-US")}
                </span>
              </div>
              <div>
                <span className="text-[#9fb3cf] block">Employer NHT (3%):</span>
                <span className="text-white font-mono font-medium mt-0.5 block">
                  ${employerNht.toLocaleString("en-US")}
                </span>
              </div>
              <div>
                <span className="text-[#9fb3cf] block">Employer Ed Tax (3.5%):</span>
                <span className="text-white font-mono font-medium mt-0.5 block">
                  ${employerEdTax.toLocaleString("en-US")}
                </span>
              </div>
              <div>
                <span className="text-[#9fb3cf] block">HEART / NTA (3%):</span>
                <span className="text-white font-mono font-medium mt-0.5 block">
                  ${employerHeart.toLocaleString("en-US")}
                </span>
              </div>
            </div>
            <div className="border-t border-white/5 pt-2 flex items-center justify-between text-xs">
              <span className="text-[#9fb3cf]">Total Community Employer Statutory Liability:</span>
              <span className="text-cyan-400 font-mono font-bold">
                ${totalEmployerLiability.toLocaleString("en-US")} JMD
              </span>
            </div>
          </div>

          {/* YTD Summary Card */}
          <div className="bg-[#0c1322] p-3.5 rounded-xl border border-white/5">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 text-xs text-center">
              <div>
                <span className="text-[10px] text-[#9fb3cf] uppercase block">YTD Gross</span>
                <span className="text-white font-mono font-semibold block mt-0.5">
                  {payslip.ytdGross || "$2425k"}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-[#9fb3cf] uppercase block">YTD PAYE</span>
                <span className="text-white font-mono font-semibold block mt-0.5">
                  {payslip.ytdPaye || "$69k"}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-[#9fb3cf] uppercase block">YTD NIS</span>
                <span className="text-white font-mono font-semibold block mt-0.5">
                  {payslip.ytdNis || "$36k"}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-[#9fb3cf] uppercase block">YTD NHT</span>
                <span className="text-white font-mono font-semibold block mt-0.5">
                  {payslip.ytdNht || "$24k"}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-[#9fb3cf] uppercase block">YTD Ed Tax</span>
                <span className="text-white font-mono font-semibold block mt-0.5">
                  {payslip.ytdEdTax || "$27k"}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-[#9fb3cf] uppercase block">YTD Net Pay</span>
                <span className="text-emerald-400 font-mono font-bold block mt-0.5">
                  {payslip.ytdNetPay || "$623k"}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Gazetted Notice */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10px] text-[#9fb3cf]/70 pt-2 border-t border-white/5">
            <span>
              Verified by Jamaican Tax Engine • Income Tax Act &amp; Holidays with Pay Act
            </span>
            <span>
              Ministry of Finance &amp; Planning 2026/2027 Gazetted Thresholds
            </span>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            className="bg-[#2061ef]/20 border border-[#2061ef]/40 hover:bg-[#2061ef]/30 text-blue-300 text-xs px-4 py-2 rounded-xl transition-colors font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="size-3.5" />
            <span>Download PDF</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-300 text-xs px-4 py-2 rounded-xl transition-colors font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <X className="size-3.5" />
            <span>Close Payslip</span>
          </button>
        </div>
      </div>
    </ReuseableModal>
  );
};

export default PayslipDetailModal;
