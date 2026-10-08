import { IElectionCandidate, IElectionPost } from "@/types";
import ElectionPostCard from "./ElectionPostCard";

interface ElectionPostsSectionProps {
  posts: IElectionPost[];
  showWinners: boolean;
  onSelectCandidate: (candidate: IElectionCandidate) => void;
}

const ElectionPostsSection: React.FC<ElectionPostsSectionProps> = ({
  posts,
  showWinners,
  onSelectCandidate,
}) => (
  <section className="space-y-3">
    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
      <h2 className="text-sm font-semibold uppercase tracking-tight text-white sm:text-base">
        Contested Community Executive Posts &amp; Standings
      </h2>
      <p className="text-[10px] text-indigo-300">
        Click any candidate to review their policy manifesto
      </p>
    </div>

    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {posts.map((post) => (
        <ElectionPostCard
          key={post._id}
          post={post}
          showWinner={showWinners}
          onSelectCandidate={onSelectCandidate}
        />
      ))}
    </div>
  </section>
);

export default ElectionPostsSection;
