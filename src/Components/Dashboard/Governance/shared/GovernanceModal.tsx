import { ReactNode } from "react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { cn } from "@/lib/utils";

interface GovernanceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  subtitle?: string;
  subtitleClassName?: string;
  icon?: ReactNode;
  titleClassName?: string;
  maxWidth?: string;
  hideHeader?: boolean;
  hideCloseButton?: boolean;
  footer?: ReactNode;
  children: ReactNode;
}

const GovernanceModal: React.FC<GovernanceModalProps> = ({
  open,
  onOpenChange,
  title,
  subtitle,
  subtitleClassName,
  icon,
  titleClassName,
  maxWidth = "sm:max-w-[510px]",
  hideHeader = false,
  hideCloseButton = false,
  footer,
  children,
}) => (
  <ReuseableModal
    open={open}
    onOpenChange={onOpenChange}
    title={
      icon || subtitle ? (
        <span className="flex items-center gap-3">
          {icon}
          <span className="block">
            <span className="block">{title}</span>
            {subtitle && (
              <span className={cn("mt-0.5 block text-[11px] font-normal! text-slate-400", subtitleClassName)}>
                {subtitle}
              </span>
            )}
          </span>
        </span>
      ) : (
        title
      )
    }
    maxWidth={maxWidth}
    className="gap-0 rounded-2xl border-white/10 bg-[#11192e] p-0 text-white shadow-2xl"
    headerClassName={cn(
      "justify-center border-b border-white/10 px-6",
      icon || subtitle ? "py-4" : "h-14",
      hideHeader && "hidden"
    )}
    titleClassName={cn("text-sm! font-semibold! tracking-tight text-white", titleClassName)}
    closeButtonClassName={cn("top-[18px] right-6 text-white", hideCloseButton && "hidden")}
    bodyClassName="px-6 pt-5 pb-4"
    footerClassName="border-t border-white/10 px-6 py-3.5"
    footer={footer}
  >
    {children}
  </ReuseableModal>
);

export default GovernanceModal;
