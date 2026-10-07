import React from "react";
import { IVerificationItem } from "@/types";

interface VerificationRequestCardProps {
  item: IVerificationItem;
  onExamineDocuments: (item: IVerificationItem) => void;
  onRequestMoreInfo: (item: IVerificationItem) => void;
  onReject: (item: IVerificationItem) => void;
  onApprove: (item: IVerificationItem) => void;
}

const VerificationRequestCard: React.FC<VerificationRequestCardProps> = ({
  item,
  onExamineDocuments,
  onRequestMoreInfo,
  onReject,
  onApprove,
}) => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 mb-5 shadow-sm space-y-4">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="size-11 rounded-full bg-[#162238] border border-white/10 flex items-center justify-center font-bold text-sm text-white shrink-0">
            {item.initials}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-base font-bold text-white tracking-tight">
                {item.name}
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#11c186]/15 text-[#11c186] border border-[#11c186]/20">
                {item.lotNumber}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase border ${
                  item.tenure === "HOMEOWNER"
                    ? "bg-[#2061ef]/20 text-[#60a5fa] border-[#2061ef]/30"
                    : "bg-purple-500/20 text-purple-300 border-purple-500/30"
                }`}
              >
                {item.tenure}
              </span>
            </div>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              {item.address} • Submitted: {item.submittedAt}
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
        <div className="bg-[#080d19] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <h4 className="text-[10px] font-bold tracking-wider text-[#9fb3cf]/70 uppercase mb-3">
              APPLICANT DETAILS
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#9fb3cf]">TRN Number:</span>
                <span className="font-semibold text-white">{item.trnNumber}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#9fb3cf]">Phone:</span>
                <span className="font-semibold text-white">{item.phone}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#9fb3cf]">Email:</span>
                <span className="font-semibold text-white break-all">{item.email}</span>
              </div>
            </div>
          </div>

          {item.homeownerInfo && (
            <div className="mt-3 pt-2.5 border-t border-white/5 text-xs text-[#ffa500] font-medium">
              Homeowner: {item.homeownerInfo}
            </div>
          )}
        </div>

        {/* Right Column: Uploaded Verification Proofs */}
        <div className="bg-[#080d19] border border-white/5 rounded-xl p-4">
          <h4 className="text-[10px] font-bold tracking-wider text-[#9fb3cf]/70 uppercase mb-3">
            UPLOADED VERIFICATION PROOFS
          </h4>
          <div className="space-y-2 text-xs">
            {item.proofs?.map((proof) => (
              <div
                key={proof.id}
                className="flex items-center justify-between gap-2 py-0.5"
              >
                <div className="text-[#9fb3cf] truncate">
                  <span className="font-medium">{proof.name}: </span>
                  <span className="text-white/80">{proof.fileName}</span>
                </div>
                <span className="text-[#11c186] font-medium shrink-0">
                  Attached ({proof.fileSize})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Note Box */}
      {item.note && (
        <div className="bg-[#1c1810] border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-200/90 italic">
          "{item.note}"
        </div>
      )}

      {/* Action Buttons Row */}
      <div className="flex items-center justify-end gap-2.5 pt-1 flex-wrap">
        <button
          type="button"
          onClick={() => onExamineDocuments(item)}
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer transition-colors"
        >
          Examine Documents
        </button>

        <button
          type="button"
          onClick={() => onRequestMoreInfo(item)}
          className="bg-transparent border border-amber-500/30 text-[#ffa500] hover:bg-amber-500/10 text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer transition-colors"
        >
          Request More Info
        </button>

        <button
          type="button"
          onClick={() => onReject(item)}
          className="bg-transparent border border-red-500/30 text-[#e53935] hover:bg-red-500/10 text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer transition-colors"
        >
          Reject
        </button>

        <button
          type="button"
          onClick={() => onApprove(item)}
          className="bg-[#11c186] hover:bg-[#0ea873] text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer transition-colors shadow-sm"
        >
          Approve Verification
        </button>
      </div>
    </div>
  );
};

export default VerificationRequestCard;

