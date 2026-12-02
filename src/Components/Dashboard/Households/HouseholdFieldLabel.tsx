interface HouseholdFieldLabelProps {
  children: string;
  required?: boolean;
}

const HouseholdFieldLabel: React.FC<HouseholdFieldLabelProps> = ({
  children,
  required,
}) => (
  <span className="text-[10px] font-medium leading-3 text-white">
    {children}
    {required && <span className="text-[#e7000b]"> *</span>}
  </span>
);

export default HouseholdFieldLabel;
