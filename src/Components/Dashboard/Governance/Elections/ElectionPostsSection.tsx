import { IElectionCandidate, IElectionPosition } from "@/types";
import ElectionPostCard from "./ElectionPostCard";

interface ElectionPostsSectionProps {
  positions: IElectionPosition[];
  showWinners: boolean;
  onSelectCandidate: (candidate: IElectionCandidate) => void;
}

const ElectionPostsSection: React.FC<ElectionPostsSectionProps> = ({ positions, showWinners, onSelectCandidate }) => (
  <section className="space-y-3">
    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
      <h2 className="text-sm font-semibold uppercase tracking-tight text-white sm:text-base">
        Contested Positions &amp; Standings
      </h2>
      <p className="text-[10px] text-indigo-300">Click any candidate to review their manifesto</p>
    </div>

    {positions.length === 0 ? (
      <p className="py-6 text-center text-sm text-secondbase-color">This election has no positions.</p>
    ) : (
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {positions.map((position) => (
          <ElectionPostCard
            key={position.id}
            position={position}
            showWinner={showWinners}
            onSelectCandidate={onSelectCandidate}
          />
        ))}
      </div>
    )}
  </section>
);

export default ElectionPostsSection;
