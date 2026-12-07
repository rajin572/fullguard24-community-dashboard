import { IElection } from "@/types";
import { ElectionStatusTag, ResultsPublishedTag } from "./ElectionBadges";
import ElectionTimeline from "./ElectionTimeline";

interface ElectionCardProps {
  election: IElection;
  onOpen: (election: IElection) => void;
}

const Count: React.FC<{ value: number | undefined; label: string }> = ({ value, label }) => (
  <div className="text-center">
    <p className="text-base font-bold text-white">{value ?? 0}</p>
    <p className="text-[10px] uppercase tracking-wide text-slate-400">{label}</p>
  </div>
);

const ElectionCard: React.FC<ElectionCardProps> = ({ election, onOpen }) => (
  <article className="flex flex-col rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
    <header className="flex flex-wrap items-center gap-2">
      <ElectionStatusTag status={election.status} />
      {election.is_result_published && <ResultsPublishedTag />}
    </header>

    <h3 className="mt-3 line-clamp-2 text-base font-bold tracking-tight text-white" title={election.title}>
      {election.title}
    </h3>
    {election.description && (
      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-400">{election.description}</p>
    )}

    <ElectionTimeline election={election} className="mt-4" />

    <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#080d19] py-2.5">
      <Count value={election.positions_count} label="Positions" />
      <Count value={election.candidates_count} label="Candidates" />
      <Count value={election.votes_count} label="Votes" />
    </div>

    <footer className="mt-4 border-t border-white/10 pt-3">
      <button
        type="button"
        onClick={() => onOpen(election)}
        className="cursor-pointer text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
      >
        Manage Election &amp; Results →
      </button>
    </footer>
  </article>
);

export default ElectionCard;
