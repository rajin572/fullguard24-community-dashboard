import { cn } from "@/lib/utils";

interface SettingsFieldLabelProps {
  children: string;
  bold?: boolean;
}

const SettingsFieldLabel: React.FC<SettingsFieldLabelProps> = ({
  children,
  bold = true,
}) => (
  <span className={cn("text-[13px] text-white", bold ? "font-semibold" : "font-normal")}>
    {children}
  </span>
);

export default SettingsFieldLabel;
