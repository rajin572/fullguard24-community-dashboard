import { ReactNode } from "react";
import { Button } from "@/Components/ui/button";
import { cn } from "@/lib/utils";
import { INDIGO_BUTTON_CLASS } from "./governanceStyles";

interface ModalCancelButtonProps {
  onClick: () => void;
  children?: ReactNode;
}

export const ModalCancelButton: React.FC<ModalCancelButtonProps> = ({
  onClick,
  children = "Cancel",
}) => (
  <Button
    type="button"
    variant="outline"
    onClick={onClick}
    className="h-9 rounded-xl border-white/10 bg-[#1e293b] px-4 text-xs font-semibold text-white hover:bg-slate-700 hover:text-white"
  >
    {children}
  </Button>
);

interface ModalSubmitButtonProps {
  formId: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export const ModalSubmitButton: React.FC<ModalSubmitButtonProps> = ({
  formId,
  disabled,
  className,
  children,
}) => (
  <Button
    type="submit"
    form={formId}
    disabled={disabled}
    className={cn("h-9 px-5", INDIGO_BUTTON_CLASS, className)}
  >
    {children}
  </Button>
);
