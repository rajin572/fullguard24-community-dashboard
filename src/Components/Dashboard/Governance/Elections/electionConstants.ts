import { ElectionStage } from "@/types";
import { NominateCandidateFormValues } from "@/schemas/nominateCandidate";
import { StartVotingFormValues } from "@/schemas/startVoting";

export const ELECTION_STAGE_OPTIONS: { value: ElectionStage; label: string }[] = [
  { value: "NOMINATIONS_OPEN", label: "Nominations Open" },
  { value: "VOTING_OPEN", label: "Voting Open" },
  { value: "VOTING_CLOSED", label: "Voting Closed" },
  { value: "CERTIFIED", label: "Certified" },
];

export const VOTING_DURATION_OPTIONS = [
  "24 Hours (1 Day - Express)",
  "48 Hours (2 Days - Standard)",
  "72 Hours (3 Days - Extended)",
  "7 Days (1 Week - Extended)",
] as const;

export const QUORUM_MARKS = [
  { value: 25, label: "25% (Low)" },
  { value: 50, label: "50% (Standard By-Laws)" },
  { value: 75, label: "75% (Super-Majority)" },
] as const;

export const getStartVotingDefaultValues = (
  title: string,
  requiredQuorumPercent: number
): StartVotingFormValues => ({
  title,
  durationPreset: VOTING_DURATION_OPTIONS[1],
  closeDate: new Date(2026, 9, 15),
  closeTime: new Date(2026, 9, 15, 18, 0),
  minimumQuorumPercent: requiredQuorumPercent,
  resetBallots: false,
  sendUrgentNotice: true,
  announcementMessage:
    "OFFICIAL Community ELECTION: Electronic voting is now LIVE! All registered lot proprietors can now cast their authenticated secret ballot for the 2026-2028 Executive Board.",
});

export const getNominateCandidateDefaultValues = (
  postId: string
): NominateCandidateFormValues => ({
  postId,
  fullName: "",
  lot: "Lot 142",
  background: "",
  pillars: "Solar perimeter lighting, Enhanced gate security, Transparent monthly dues reporting",
  statement: "",
});
