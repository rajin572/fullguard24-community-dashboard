import { IElection, IElectionPost } from "@/types";

export const getPostTotalVotes = (post: IElectionPost): number =>
  post.candidates.reduce((total, candidate) => total + candidate.votes, 0);

export const getVotePercent = (votes: number, totalVotes: number): number =>
  totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;

export const getLeadingCandidateId = (post: IElectionPost): string | null => {
  if (post.candidates.length === 0) return null;
  return post.candidates.reduce((leader, candidate) =>
    candidate.votes > leader.votes ? candidate : leader
  )._id;
};

export const countNominees = (election: IElection): number =>
  election.posts.reduce((total, post) => total + post.candidates.length, 0);

export const getQuorumPercent = (election: IElection): number =>
  election.eligibleLots > 0
    ? Math.round((election.verifiedLotsVoted / election.eligibleLots) * 100)
    : 0;

export const getQuorumLots = (eligibleLots: number, percent: number): number =>
  Math.round((eligibleLots * percent) / 100);
