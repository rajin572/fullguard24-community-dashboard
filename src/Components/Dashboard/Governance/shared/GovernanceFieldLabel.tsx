interface GovernanceFieldLabelProps {
  children: string;
  required?: boolean;
}

const GovernanceFieldLabel: React.FC<GovernanceFieldLabelProps> = ({
  children,
  required,
}) => (
  <span className="text-[13px] font-semibold text-white">
    {children}
    {required && " *"}
  </span>
);

export default GovernanceFieldLabel;
