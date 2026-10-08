import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IElection } from "@/types";
import { countNominees } from "./electionUtils";

interface BallotStructureSummaryProps {
  election: IElection;
}

const BallotStructureSummary: React.FC<BallotStructureSummaryProps> = ({ election }) => (
  <div className="rounded-xl border border-white/15 bg-[#0b1324] px-3.5 py-3">
    <div className="flex items-center justify-between text-[10px] font-semibold">
      <span className="text-white">
        Ballot Structure ({election.posts.length} Executive Posts)
      </span>
      <span className="text-emerald-400">{countNominees(election)} Total Nominees</span>
    </div>

    <div className="mt-2 flex flex-wrap gap-1.5">
      {election.posts.map((post) => (
        <Tag
          key={post._id}
          className="rounded-md bg-[#1b2740] px-2 py-0.5 text-[9px] font-medium text-slate-200"
        >
          {`${post.title} (${post.candidates.length} candidates)`}
        </Tag>
      ))}
    </div>
  </div>
);

export default BallotStructureSummary;
