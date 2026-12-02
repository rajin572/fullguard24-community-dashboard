import React from "react";
import ReusableTable, { Column, FooterCell } from "@/Components/ui/CustomUi/ReuseableTable";
import { cn } from "@/lib/utils";
import { PAYROLL_CARD_CLASS, PAYROLL_TD_CLASS, PAYROLL_TH_CLASS } from "./payrollStyles";

interface PayrollTableCardProps<T> {
  data: T[];
  columns: Column<T>[];
  /** Card title row above the table. Leave out for a table without a title bar. */
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  headerRight?: React.ReactNode;
  /** Height of the column-header row, as in the design (39px by default). */
  headRowClassName?: string;
  /** Height of each body row. */
  rowHeightClassName?: string;
  /** Extra classes for every column header, e.g. letter spacing. */
  headClassName?: string;
  /** Extra classes for every body row. */
  rowClassName?: string;
  /**
   * "default" is the flat ledger on the Employees tab. "striped" is the darker
   * card with zebra rows used by Payroll Runs, Timesheets and the other run tables.
   */
  variant?: "default" | "striped";
  /** Totals row under the body; each cell gets the body cell padding. */
  footer?: FooterCell[];
  footerRowClassName?: string;
  className?: string;
  titleBarClassName?: string;
  titleClassName?: string;
  pagination?: boolean;
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  total?: number;
}

/**
 * The bordered card + table used by every Payroll & HR list. Column header and
 * cell styles come from the design; columns may add their own classes on top.
 */
function PayrollTableCard<T>({
  data,
  columns,
  title,
  subtitle,
  headerRight,
  headRowClassName = "h-[39px]",
  rowHeightClassName = "h-[52px]",
  headClassName,
  rowClassName,
  variant = "default",
  footer,
  footerRowClassName,
  className,
  titleBarClassName,
  titleClassName,
  pagination = false,
  currentPage,
  setCurrentPage,
  limit,
  total,
}: PayrollTableCardProps<T>) {
  const striped = variant === "striped";
  const styledColumns = columns.map((column) => ({
    ...column,
    headerClassName: cn(
      PAYROLL_TH_CLASS,
      striped && "px-[12px] text-[9.4px] leading-[11px] text-[#8391a8]",
      headClassName,
      column.headerClassName
    ),
    cellClassName: cn(PAYROLL_TD_CLASS, striped && "px-[12px]", rowHeightClassName, column.cellClassName),
  }));

  return (
    <div className={cn(PAYROLL_CARD_CLASS, "overflow-hidden", striped && "border-[#1e2d46] bg-[#10192c]", className)}>
      {title && (
        <div
          className={cn(
            "flex items-center justify-between gap-4 border-b border-[#26364e] px-[15px] pt-[9px] pb-[9px]",
            striped && "min-h-[47px] border-[#1a253a] px-[16px] py-[8px]",
            titleBarClassName
          )}
        >
          <div className="min-w-0">
            <h2 className={cn("text-[14px] font-semibold leading-5 text-[#f8fbff]", titleClassName)}>{title}</h2>
            {subtitle && <p className="mt-0.5 text-[10px] leading-[14px] text-[#829bbb]">{subtitle}</p>}
          </div>
          {headerRight && <div className="shrink-0">{headerRight}</div>}
        </div>
      )}

      <ReusableTable
        data={data}
        columns={styledColumns}
        scroll={false}
        pagination={pagination}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
        footer={footer?.map((cell) => ({
          ...cell,
          className: cn(PAYROLL_TD_CLASS, striped && "px-[12px]", cell.className),
        }))}
        footerClassName="border-t-0 bg-transparent font-normal"
        footerRowClassName={cn("border-t border-[#202c42] hover:bg-transparent", footerRowClassName)}
        containerClassName="overflow-x-auto"
        tableClassName="rounded-none! bg-transparent"
        headerRowClassName={cn(
          "border-b border-[#26364e] bg-[#0b1224] hover:bg-[#0b1224]",
          striped && "border-[#182237] bg-[#090f22] hover:bg-[#090f22]",
          headRowClassName
        )}
        rowClassName={cn(
          "border-b border-[#26344c] last:border-b-0 hover:bg-white/[0.02]",
          striped && "border-[#182237] even:bg-[#121b2e]",
          rowClassName
        )}
      />
    </div>
  );
}

export default PayrollTableCard;
