import React from "react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { cn } from "@/lib/utils";

interface PayrollModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  /** Green context pill above the title, e.g. "Phoenix Park Village 2 • Community Corporation". */
  badge?: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  /** Tailwind max-width class for the dialog, 770px by default. */
  maxWidth?: string;
  className?: string;
  headerClassName?: string;
  titleClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
  closeButtonClassName?: string;
  /**
   * Replaces the pill / title / subtitle block with custom markup (e.g. the
   * employee profile header). The title is still given to screen readers.
   */
  customHeader?: React.ReactNode;
}

/**
 * Dialog shell shared by the Payroll & HR modals: context pill, title,
 * subtitle and close button over a divider, a scrolling body and a footer.
 * The modal is portaled out of the page, so it sets the Payroll font itself.
 */
const PayrollModal: React.FC<PayrollModalProps> = ({
  open,
  onOpenChange,
  title,
  badge,
  subtitle,
  children,
  footer,
  maxWidth = "sm:max-w-[770px]",
  className,
  headerClassName,
  titleClassName,
  bodyClassName,
  footerClassName,
  closeButtonClassName,
  customHeader,
}) => (
  <ReusableModal
    open={open}
    onOpenChange={onOpenChange}
    onOpenAutoFocus={(event) => event.preventDefault()}
    maxWidth={maxWidth}
    title={
      customHeader ? (
        title
      ) : (
      <>
        {badge && (
          <span className="mb-[7px] inline-flex h-[23px] items-center rounded-[3px] border border-[#086d59] bg-[#07342f] px-[6px] text-[10.5px] font-bold uppercase leading-none text-[#00dda5]">
            {badge}
          </span>
        )}
        <span className={cn("block text-[22px] font-bold leading-[26px] text-[#f8fbff]", titleClassName)}>{title}</span>
      </>
      )
    }
    description={customHeader ? undefined : subtitle}
    className={cn(
      "font-jakarta max-h-[92vh] gap-0 rounded-[20px] border-[#344760] bg-[#111a2d] p-0 text-white shadow-2xl",
      className
    )}
    headerClassName={cn(
      customHeader && "sr-only",
      "mx-[25px] gap-0 border-b border-[#26364e] pt-[25px] pb-[8px] text-left [&_[data-slot=dialog-description]]:mt-[6px] [&_[data-slot=dialog-description]]:text-[10px] [&_[data-slot=dialog-description]]:leading-[12px] [&_[data-slot=dialog-description]]:text-[#98a8bf]",
      headerClassName
    )}
    titleClassName="flex flex-col items-start text-[22px]! font-bold leading-none tracking-normal"
    closeButtonClassName={cn("top-[39px] right-[24px] cursor-pointer text-[#8798af] opacity-100 hover:text-white data-[state=open]:bg-transparent data-[state=open]:text-[#8798af] [&_svg:not([class*='size-'])]:size-[16px]", closeButtonClassName)}
    bodyClassName={cn("px-[25px] py-0", bodyClassName)}
    footerClassName={cn(
      "mx-[25px] border-t border-[#25364e] pt-[17px] pb-[25px] sm:justify-between",
      footerClassName
    )}
    footer={footer}
  >
    {customHeader}
    {children}
  </ReusableModal>
);

export default PayrollModal;
