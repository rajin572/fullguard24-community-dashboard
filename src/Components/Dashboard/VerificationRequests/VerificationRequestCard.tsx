import React from "react";
import { Eye } from "lucide-react";
import { IPendingVerification } from "@/types";
import { isHomeowner } from "@/Components/Dashboard/Households/residentDisplay";
import {
  applicantInitials,
  applicantName,
  formatSubmittedAt,
  identityProofs,
  verificationAddress,
  verificationLot,
} from "./verificationDisplay";
import { useCanManage } from "@/hooks/usePermissions";

interface VerificationRequestCardProps {
  item: IPendingVerification;
  onViewAttachment: (item: IPendingVerification, index: number) => void;
  onReject: (item: IPendingVerification) => void;
  onApprove: (item: IPendingVerification) => void;
}

const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-[#9fb3cf] shrink-0">{label}:</span>
    <span className="font-semibold text-white break-all text-right">{value}</span>
  </div>
);

const VerificationRequestCard: React.FC<VerificationRequestCardProps> = ({
  item,
  onViewAttachment,
  onReject,
  onApprove,
}) => {
  const canManage = useCanManage();
  const proofs = identityProofs(item);
  const homeowner = isHomeowner(item.resident_type);

  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 mb-5 shadow-sm space-y-4">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="size-11 rounded-full bg-[#162238] border border-white/10 flex items-center justify-center font-bold text-sm text-white shrink-0">
            {applicantInitials(item)}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-base font-bold text-white tracking-tight">
                {applicantName(item)}
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#11c186]/15 text-[#11c186] border border-[#11c186]/20">
                {verificationLot(item)}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase border ${
                  homeowner
                    ? "bg-[#2061ef]/20 text-[#60a5fa] border-[#2061ef]/30"
                    : "bg-purple-500/20 text-purple-300 border-purple-500/30"
                }`}
              >
                {homeowner ? "HOMEOWNER" : "TENANT"}
              </span>
            </div>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              {verificationAddress(item)} • Submitted: {formatSubmittedAt(item.created_at)}
            </p>
          </div>
        </div>

        <div className="self-start sm:self-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-500/10 text-[#ffa500] border border-amber-500/30">
            PENDING REVIEW
          </span>
        </div>
      </div>

      {/* Details & Proofs Two-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Column: Applicant Details */}
        <div className="bg-[#080d19] border border-white/5 rounded-xl p-4">
          <h4 className="text-[10px] font-bold tracking-wider text-[#9fb3cf]/70 uppercase mb-3">
            APPLICANT DETAILS
          </h4>
          <div className="space-y-2 text-xs">
            <DetailRow label="Phone" value={item.user.phone || "—"} />
            <DetailRow label="Email" value={item.user.email} />
            <DetailRow label="Phase" value={item.phase || "—"} />
          </div>
        </div>

        {/* Right Column: Uploaded Verification Proofs */}
        <div className="bg-[#080d19] border border-white/5 rounded-xl p-4">
          <h4 className="text-[10px] font-bold tracking-wider text-[#9fb3cf]/70 uppercase mb-3">
            UPLOADED VERIFICATION PROOFS
          </h4>
          {proofs.length === 0 ? (
            <p className="text-xs text-[#9fb3cf]">No documents uploaded.</p>
          ) : (
            <div className="space-y-2 text-xs">
              {proofs.map((proof, index) => (
                <div
                  key={proof.id}
                  className="flex items-center justify-between gap-2 py-0.5"
                >
                  <div className="text-[#9fb3cf] truncate" title={proof.fileName}>
                    <span className="font-medium">{proof.name}: </span>
                    <span className="text-white/80">{proof.fileName}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[#11c186] font-medium">Attached</span>
                    <button
                      type="button"
                      onClick={() => onViewAttachment(item, index)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#60a5fa] hover:text-white bg-[#2061ef]/10 hover:bg-[#2061ef]/25 border border-[#2061ef]/30 px-2 py-0.5 rounded-md cursor-pointer transition-colors"
                    >
                      <Eye className="size-3" /> View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex items-center justify-end gap-2.5 pt-1 flex-wrap">
        {canManage && (
          <button
            type="button"
            onClick={() => onReject(item)}
            className="bg-transparent border border-red-500/30 text-[#e53935] hover:bg-red-500/10 text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer transition-colors"
          >
            Reject
          </button>
        )}

        {canManage && (
          <button
            type="button"
            onClick={() => onApprove(item)}
            className="bg-[#11c186] hover:bg-[#0ea873] text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer transition-colors shadow-sm"
          >
            Approve Verification
          </button>
        )}
      </div>
    </div>
  );
};

export default VerificationRequestCard;
