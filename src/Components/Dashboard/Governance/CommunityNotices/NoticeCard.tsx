import React from "react";
import { ICommunityNotice } from "@/types";

interface NoticeCardProps {
  notice: ICommunityNotice;
  onResendAlert: (notice: ICommunityNotice) => void;
}

const NoticeCard: React.FC<NoticeCardProps> = ({ notice, onResendAlert }) => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 space-y-3 shadow-sm hover:border-white/15 transition-colors">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Priority Tag */}
          <span className="border border-amber-500/50 text-amber-400 text-[10px] font-extrabold px-2 py-0.5 rounded tracking-wider uppercase bg-amber-500/5">
            {notice.priority}
          </span>

          {/* Category */}
          <span className="text-slate-400 text-xs font-normal">
            • {notice.category}
          </span>

          {/* Headline */}
          <h3 className="text-white font-semibold text-sm tracking-tight ml-1">
            {notice.headline}
          </h3>
        </div>

        {/* Date */}
        <span className="text-xs text-slate-400 font-mono self-start sm:self-auto shrink-0">
          {notice.date}
        </span>
      </div>

      {/* Notice Content / Description */}
      <p className="text-xs text-slate-300 leading-relaxed">
        {notice.content}
      </p>

      {/* Footer Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/5 text-xs">
        {/* Left: Issued by & Target */}
        <div className="flex items-center gap-2 text-slate-400 flex-wrap">
          <span>Issued by:</span>
          <span className="text-white font-medium">{notice.issuedBy}</span>
          <span>• Target:</span>
          <span className="text-blue-400 font-medium">{notice.targetDescription}</span>
        </div>

        {/* Right: Delivery status & Resend link */}
        <div className="flex items-center gap-4 shrink-0">
          <span className="text-emerald-400 font-medium">
            ✓ {notice.deliveryRate}% Delivered
          </span>

          <button
            type="button"
            onClick={() => onResendAlert(notice)}
            className="text-blue-400 hover:text-blue-300 font-medium cursor-pointer transition-colors"
          >
            Resend Push Alert
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoticeCard;

