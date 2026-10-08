import { IElectionCandidate, IElectionPost } from "@/types";
import CandidateCard from "./CandidateCard";
import {
  getLeadingCandidateId,
  getPostTotalVotes,
  getVotePercent,
} from "./electionUtils";

interface ElectionPostCardProps {
  post: IElectionPost;
  showWinner: boolean;
  onSelectCandidate: (candidate: IElectionCandidate) => void;
}

const ElectionPostCard: React.FC<ElectionPostCardProps> = ({
  post,
  showWinner,
  onSelectCandidate,
}) => {
  const totalVotes = getPostTotalVotes(post);
  const leadingId = getLeadingCandidateId(post);

  return (
    <section className="rounded-2xl border border-white/10 bg-[#0c1322] p-4 shadow-sm">
      <header className="flex items-start justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-white">{post.title}</h3>
        <span className="shrink-0 text-xs font-semibold text-indigo-300">
          {totalVotes} Votes
        </span>
      </header>
      <p className="mt-0.5 truncate text-[10px] text-slate-400">{post.description}</p>

      <div className="mt-3 space-y-2.5">
        {post.candidates.map((candidate) => {
          const isLeading = candidate._id === leadingId;
          return (
            <CandidateCard
              key={candidate._id}
              candidate={candidate}
              percent={getVotePercent(candidate.votes, totalVotes)}
              isLeading={isLeading}
              isWinner={showWinner && isLeading}
              onSelect={onSelectCandidate}
            />
          );
        })}
      </div>
    </section>
  );
};

export default ElectionPostCard;
