import React from "react";
import { Download, Printer, X } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { IPayslipItem } from "@/types";
import { cn } from "@/lib/utils";
// import { toast } from "sonner";
// import { useLazyDownloadPayslipPdfQuery } from "@/redux/features/payroll/payrollApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

/** The community corporation is the direct employer printed on every payslip. */
const PAYSLIP_EMPLOYER = {
  initials: "PPV2",
  nameLine1: "Phoenix Park Village 2",
  nameLine2: "Community Corporation",
  trn: "002-841-992",
  parish: "St. Catherine, Jamaica",
  taxYear: "2026",
};

const money = (value: number) => `$${value.toLocaleString("en-US")}`;

/** Bordered navy panel used for every block inside the payslip sheet. */
const SlipPanel: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => (
  <div className={cn("rounded-[12px] border border-[#1f2d47] bg-[#10182c]", className)}>{children}</div>
);

/** "Basic Wage / Salary ........ $240,000" line. */
const AmountRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-[10px] leading-[12px] text-[#bdc2ca]">{label}</span>
    <span className="text-[9.8px] font-semibold leading-[13px] text-[#f7fbff]">{value}</span>
  </div>
);

/** Small "Label / Value" pair in the employee and employer grids. */
const LabeledValue: React.FC<{ label: string; value: React.ReactNode; valueClassName?: string; children?: React.ReactNode }> = ({
  label,
  value,
  valueClassName,
  children,
}) => (
  <div className="min-w-0">
    <p className="text-[9.8px] leading-[12px] text-[#6f9bbc]">{label}</p>
    <p className={cn("mt-[7px] truncate text-[11.8px] font-semibold leading-[15px] text-[#f7fbff]", valueClassName)}>{value}</p>
    {children}
  </div>
);

const TOP_BUTTON_CLASS =
  "inline-flex h-[31px] cursor-pointer items-center justify-center gap-[8px] rounded-[9px] border text-[12.4px] font-semibold transition-colors [&_svg]:size-[14px] [&_svg]:stroke-[2.2]";
const FOOTER_BUTTON_CLASS =
  "inline-flex h-[38px] cursor-pointer items-center justify-center gap-[10px] rounded-[9px] border text-[11px] font-semibold transition-colors [&_svg]:size-[14px] [&_svg]:stroke-[2.2]";

interface PayslipDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payslip: IPayslipItem | null;
}

const PayslipDetailModal: React.FC<PayslipDetailModalProps> = ({ open, onOpenChange, payslip }) => {
  // const [downloadPayslipPdf, { isFetching: isDownloading }] = useLazyDownloadPayslipPdfQuery();

  if (!payslip) return null;

  const basicWage = payslip.basicSalary ?? 240000;
  const allowances = payslip.allowances ?? 25000;
  const grossAmount = payslip.grossEarnings ?? payslip.grossPay ?? basicWage + allowances;

  const paye = payslip.payeTax ?? 33011;
  const nis = payslip.nisDeduction ?? 7950;
  const nht = payslip.nhtDeduction ?? 5300;
  const edTax = payslip.edTaxDeduction ?? 5784;
  const deductionsAmount = payslip.employeeDeductions ?? payslip.totalDeductions ?? paye + nis + nht + edTax;
  const netAmount = payslip.netDisbursed ?? payslip.netPay ?? grossAmount - deductionsAmount;

  const employerNis = payslip.employerNis ?? 7950;
  const employerNht = payslip.employerNht ?? 7950;
  const employerEdTax = payslip.employerEdTax ?? 9275;
  const employerHeart = payslip.employerHeart ?? 7950;
  // The four lines above always add up to the liability printed under them.
  const totalEmployerLiability = employerNis + employerNht + employerEdTax + employerHeart;

  const ytd = [
    { label: "YTD Gross", value: payslip.ytdGross ?? "$2425k" },
    { label: "YTD PAYE", value: payslip.ytdPaye ?? "$69k" },
    { label: "YTD NIS", value: payslip.ytdNis ?? "$36k" },
    { label: "YTD NHT", value: payslip.ytdNht ?? "$24k" },
    { label: "YTD Ed Tax", value: payslip.ytdEdTax ?? "$27k" },
    { label: "YTD Net Pay", value: payslip.ytdNetPay ?? "$623k", highlight: true },
  ];

  const handlePrint = () => window.print();

  const handleDownloadPdf = async () => {
    // TODO: switch to the server-rendered PDF once the endpoint is live.
    /*
    await tryCatchWrapper(
      async () => {
        const blob = await downloadPayslipPdf(payslip._id).unwrap();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${payslip.payslipNumber ?? payslip.payslipId}.pdf`;
        link.click();
        URL.revokeObjectURL(url);
      },
      { toastLoadingMessage: "Preparing payslip PDF..." }
    );
    return;
    */
    // Local fallback: the browser's "Save as PDF" print dialog.
    window.print();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={onOpenChange}
      onOpenAutoFocus={(event) => event.preventDefault()}
      title={`Payslip • ${payslip.employeeName}`}
      maxWidth="sm:max-w-[671px]"
      className="font-jakarta max-h-[96vh] gap-0 rounded-[20px] border-[#243652] bg-[#11192c] p-0 text-white shadow-2xl"
      headerClassName="sr-only"
      closeButtonClassName="hidden"
      bodyClassName="p-0"
      footerClassName="mx-[24px] mt-[20px] flex-row justify-end gap-[9px] border-t border-[#212c43] pt-[20px] pb-[24px] sm:justify-end"
      footer={
        <>
          <button
            type="button"
            onClick={handleDownloadPdf}
            className={cn(FOOTER_BUTTON_CLASS, "w-[137px] border-[#30435d] bg-[#1d2b40] text-[#f4f7fd] hover:bg-[#24354d] [&_svg]:text-[#00d9ef]")}
          >
            <Download />
            Download PDF
          </button>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className={cn(FOOTER_BUTTON_CLASS, "w-[147px] border-[#97184a] bg-[#421027] text-[#ffbed2] hover:bg-[#521431]")}
          >
            <X />
            Close Payslip
          </button>
        </>
      }
    >
      {/* Sheet toolbar */}
      <div className="flex min-h-[67px] items-center justify-between gap-3 border-b border-[#202b42] pr-[24px] pl-[22px]">
        <div className="flex items-center gap-[9px]">
          <span className="inline-flex h-[22px] items-center rounded-[3px] border border-[#025a54] bg-[#063a3c] px-[10px] text-[9.9px] font-bold uppercase leading-none text-[#00f1c3]">
            Official Community Staff Payslip
          </span>
          <span className="text-[11.2px] leading-[14px] text-[#a9aaad]">Tax Year {PAYSLIP_EMPLOYER.taxYear}</span>
        </div>
        <div className="flex items-center gap-[8px]">
          <button
            type="button"
            onClick={handlePrint}
            className={cn(TOP_BUTTON_CLASS, "w-[74px] border-[#2c3d57] bg-[#1d2b40] text-[#f4f7fd] hover:bg-[#24354d] [&_svg]:text-[#00d9ef]")}
          >
            <Printer />
            Print
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            className={cn(TOP_BUTTON_CLASS, "w-[66px] border-[#00aa7e] bg-[#00aa7e] text-[#f4f7fd] hover:bg-[#009a72]")}
          >
            <Download />
            PDF
          </button>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className={cn(TOP_BUTTON_CLASS, "w-[78px] border-[#811744] bg-[#3c1028] text-[#ffbed2] hover:bg-[#4a1431]")}
          >
            <X />
            Close
          </button>
        </div>
      </div>

      {/* Printable payslip sheet */}
      <div className="px-[24px] pt-[20px]">
        <article className="rounded-[16px] border border-[#131d34] bg-[#02081b] px-[24px] pt-[24px] pb-[46px]">
          {/* Employer + pay period */}
          <header className="border-b border-[#141c32] pb-[14px]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-[10px]">
                <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[9px] bg-[#00ab7c] text-[10px] font-bold text-white">
                  {PAYSLIP_EMPLOYER.initials}
                </span>
                <div>
                  <h3 className="text-[20px] font-bold leading-[23px] text-[#f7fbff]">
                    {PAYSLIP_EMPLOYER.nameLine1}
                    <br />
                    {PAYSLIP_EMPLOYER.nameLine2}
                  </h3>
                  <p className="mt-[3px] text-[10px] leading-[12px] text-[#6a95b8]">
                    TRN: {PAYSLIP_EMPLOYER.trn} • {PAYSLIP_EMPLOYER.parish}
                  </p>
                </div>
              </div>
              <dl className="space-y-[3px] text-[9.5px] leading-[12px] [&>div]:flex [&>div]:items-start [&>div]:justify-end [&>div]:gap-[6px] [&_dd]:text-right">
                <div>
                  <dt className="text-[#babec6]">Pay Period:</dt>
                  <dd className="max-w-[146px] font-semibold text-[#f7fbff]">
                    {payslip.periodLabel || "October 2026 Monthly (Oct 01 – Oct 31, 2026)"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#babec6]">Payment Date:</dt>
                  <dd className="font-semibold text-[#00dff4]">{payslip.paymentDate || payslip.payDate || "2026-10-31"}</dd>
                </div>
                <div>
                  <dt className="text-[#babec6]">Frequency:</dt>
                  <dd className="font-semibold uppercase text-[#f7fbff]">{payslip.frequency || "Monthly"}</dd>
                </div>
              </dl>
            </div>
            <p className="mt-[13px] text-[12px] leading-[15px] text-[#00d4a4]">
              Community-Employed Staff Payroll • Direct Employer
            </p>
          </header>

          {/* Employee details */}
          <SlipPanel className="mt-[21px] grid grid-cols-2 gap-y-3 px-[15px] pt-[16px] pb-[10px] sm:grid-cols-4">
            <LabeledValue label="Employee Name" value={payslip.employeeName} />
            <LabeledValue label="Employee ID / Position" value={payslip.employeeId} valueClassName="font-bold text-[#00dff4]">
              <p className="mt-[3px] truncate pr-[8px] text-[9.8px] leading-[12px] text-[#bdc2ca]">
                {payslip.employeePosition || "Staff"}
              </p>
            </LabeledValue>
            <LabeledValue label="TRN Number" value={payslip.trn || "134-882-901"} />
            <LabeledValue label="NIS Number" value={payslip.nis || "C8492019"} />
          </SlipPanel>

          {/* Earnings vs deductions */}
          <div className="mt-[20px] grid gap-[16px] md:grid-cols-2">
            <SlipPanel className="flex flex-col px-[15px] pt-[16px] pb-[14px]">
              <h4 className="border-b border-[#202a40] pb-[8px] text-[10px] font-bold uppercase leading-[12px] text-[#00efbb]">
                Gross Earnings
              </h4>
              <div className="mt-[10px] space-y-[11px]">
                <AmountRow label="Basic Wage / Salary" value={money(basicWage)} />
                <AmountRow label="Taxable Allowances" value={`+${money(allowances)}`} />
              </div>
              <div className="mt-[9px] flex items-center justify-between border-t border-[#303b54] pt-[11px]">
                <span className="text-[12px] font-bold leading-[15px] text-[#f7fbff]">Total Gross Pay</span>
                <span className="text-[10.7px] font-bold leading-[14px] text-[#00f1b8]">{money(grossAmount)} JMD</span>
              </div>
            </SlipPanel>

            <SlipPanel className="flex flex-col px-[15px] pt-[16px] pb-[14px]">
              <h4 className="border-b border-[#202a40] pb-[8px] text-[10px] font-bold uppercase leading-[12px] text-[#ff376b]">
                Employee Deductions
              </h4>
              <div className="mt-[10px] space-y-[11px]">
                <AmountRow label="PAYE (Income Tax)" value={paye > 0 ? `-${money(paye)}` : "$0"} />
                <AmountRow label="NIS (National Insurance - 3%)" value={`-${money(nis)}`} />
                <AmountRow label="NHT (Housing Trust - 2%)" value={`-${money(nht)}`} />
                <AmountRow label="Education Tax (2.25%)" value={`-${money(edTax)}`} />
              </div>
              <div className="mt-[9px] flex items-center justify-between border-t border-[#303b54] pt-[11px]">
                <span className="text-[12px] font-bold leading-[15px] text-[#f7fbff]">Total Deductions</span>
                <span className="text-[10.7px] font-bold leading-[14px] text-[#ff3c71]">-{money(deductionsAmount)} JMD</span>
              </div>
            </SlipPanel>
          </div>

          {/* Net take-home */}
          <div className="mt-[20px] flex min-h-[85px] flex-wrap items-center justify-between gap-3 rounded-[12px] border-2 border-[#009b77] bg-[#02342f] px-[17px] py-[12px]">
            <div>
              <p className="text-[12.3px] font-bold uppercase leading-[15px] text-[#00efbd]">
                Net Take-Home Salary (Disbursed to Bank Account)
              </p>
              <p className="mt-[7px] text-[10px] leading-[12px] text-[#bac9cb]">
                Transferred via ACH Direct Deposit to Employee Commercial Bank Account
              </p>
            </div>
            <div className="text-right">
              <p className="text-[21.5px] font-bold leading-[26px] text-[#f7fbff]">{money(netAmount)}</p>
              <p className="mt-[6px] text-[9.6px] leading-[12px] text-[#00c099]">JMD Net</p>
            </div>
          </div>

          {/* Employer statutory contributions */}
          <SlipPanel className="mt-[20px] px-[15px] pt-[16px] pb-[14px]">
            <div className="flex items-start justify-between gap-4 border-b border-[#222c42] pb-[6px]">
              <p className="max-w-[410px] text-[10.3px] uppercase leading-[13px] text-[#04adc2]">
                Employer Statutory Contributions (Paid by Community Corporation — Does Not Reduce Employee Net Pay)
              </p>
              <p className="w-[94px] shrink-0 pr-[14px] text-[9.2px] leading-[12px] text-[#73819a]">TAJ Remittance Schedule</p>
            </div>
            <div className="grid grid-cols-2 gap-y-3 border-b border-[#1d273d] pt-[12px] pb-[7px] sm:grid-cols-4">
              {[
                { label: "Employer NIS (3%)", value: employerNis },
                { label: "Employer NHT (3%)", value: employerNht },
                { label: "Employer Ed Tax (3.5%)", value: employerEdTax },
                { label: "HEART / NTA (3%)", value: employerHeart },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[9.8px] leading-[12px] text-[#6690b1]">{item.label}</p>
                  <p className="mt-[3px] text-[11.4px] font-semibold leading-[16px] text-[#f7fbff]">{money(item.value)}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-3 pt-[12px]">
              <span className="text-[10px] leading-[12px] text-[#6891b2]">Total Community Employer Statutory Liability:</span>
              <span className="text-[9.4px] font-bold leading-[12px] text-[#00dff4]">{money(totalEmployerLiability)} JMD</span>
            </div>
          </SlipPanel>

          {/* Year-to-date */}
          <SlipPanel className="mt-[20px] grid min-h-[51px] grid-cols-3 items-center gap-y-2 px-[15px] py-[11px] sm:grid-cols-6">
            {ytd.map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-[9.6px] leading-[12px] text-[#7191ae]">{item.label}</p>
                <p className={cn("mt-[3px] text-[9.8px] font-bold leading-[13px]", item.highlight ? "text-[#00f1b8]" : "text-[#f7fbff]")}>
                  {item.value}
                </p>
              </div>
            ))}
          </SlipPanel>

          {/* Compliance footnote */}
          <div className="mt-[20px] grid gap-3 border-t border-[#141d32] pt-[8px] text-[10px] leading-[12px] sm:grid-cols-[1fr_250px]">
            <p className="max-w-[285px] text-[#00a889]">Verified by Jamaican Tax Engine • Income Tax Act &amp; Holidays with Pay Act</p>
            <p className="text-[#748096]">Ministry of Finance &amp; Planning 2026/2027 Gazetted Thresholds</p>
          </div>
        </article>
      </div>
    </ReusableModal>
  );
};

export default PayslipDetailModal;
