import { IElectionCandidate, IElectionPosition } from "@/types";
import CandidateCard from "./CandidateCard";
import { getVotePercent } from "./electionConstants";

interface ElectionPostCardProps {
  position: IElectionPosition;
  showWinner: boolean;
  onSelectCandidate: (candidate: IElectionCandidate) => void;
}

const votesOf = (candidate: IElectionCandidate) => candidate.vote_items_count ?? 0;

const ElectionPostCard: React.FC<ElectionPostCardProps> = ({ position, showWinner, onSelectCandidate }) => {
  // Only approved candidates stand in the vote; pending/rejected ones are handled under Candidate Applications.
  const candidates = (position.candidates ?? []).filter((candidate) => candidate.status === "approved");
  const totalVotes = candidates.reduce((total, candidate) => total + votesOf(candidate), 0);
  const topVotes = Math.max(0, ...candidates.map(votesOf));

  return (
    <section className="rounded-2xl border border-white/10 bg-[#0c1322] p-4 shadow-sm">
      <header className="flex items-start justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-white">{position.title}</h3>
        <span className="shrink-0 text-xs font-semibold text-indigo-300">{totalVotes} Votes</span>
      </header>
      {position.description && <p className="mt-0.5 text-[10px] text-slate-400">{position.description}</p>}

      <div className="mt-3 space-y-2.5">
        {candidates.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/10 px-3 py-4 text-center text-[11px] text-slate-400">
            No approved candidates yet.
          </p>
        ) : (
          candidates.map((candidate) => {
            const votes = votesOf(candidate);
            const isLeading = totalVotes > 0 && votes === topVotes;
            return (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                votes={votes}
                percent={getVotePercent(votes, totalVotes)}
                isLeading={isLeading}
                isWinner={showWinner && isLeading}
                onSelect={onSelectCandidate}
              />
            );
          })
        )}
      </div>
    </section>
  );
};

export default ElectionPostCard;
