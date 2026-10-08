import { Shield } from "lucide-react";
import { IOperationalPolicy } from "@/types";
import PolicyRow from "./PolicyRow";

interface OperationalPoliciesCardProps {
  policies: IOperationalPolicy[];
}

const OperationalPoliciesCard: React.FC<OperationalPoliciesCardProps> = ({
  policies,
}) => (
  <section className="rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
    <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-tight text-white sm:text-base">
      <Shield className="size-4 text-indigo-400" />
      Operational &amp; Security Policies
    </h2>

    <div className="space-y-2.5">
      {policies.map((policy) => (
        <PolicyRow key={policy._id} policy={policy} />
      ))}
    </div>
  </section>
);

export default OperationalPoliciesCard;
