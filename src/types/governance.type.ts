export interface ICommunityNotice {
  id: number;
  community_id: number;
  created_by: number;
  notice_type: string;
  notice_title: string;
  is_important: boolean;
  description: string;
  affected_date: string;
  affected_start_time: string;
  affected_end_time: string;
  location: string;
  reason: string;
  target_phases: string[];
  attachment: string | null;
  created_at: string;
  updated_at: string;
}

export interface IGetCommunityNoticesArgs {
  page: number;
  per_page: number;
  search?: string;
  phase?: string;
}

export type ElectionStage =
  | "NOMINATIONS_OPEN"
  | "VOTING_OPEN"
  | "VOTING_CLOSED"
  | "CERTIFIED";

export interface IElectionCandidate {
  _id: string;
  fullName: string;
  lot: string;
  background: string;
  photo: string | null;
  votes: number;
  highlights: string[];
  statement: string;
  pillars: string[];
}

export interface IElectionPost {
  _id: string;
  title: string;
  description: string;
  candidates: IElectionCandidate[];
}

export interface IElectionCertification {
  certifiedBy: string;
  certifiedByRole: string;
  certifiedAt: string;
  legalPercent: number;
  verificationHash: string;
  hashStatus: string;
  auditNotes: string;
}

export interface IElection {
  _id: string;
  eyebrow: string;
  title: string;
  description: string;
  stage: ElectionStage;
  eligibleLots: number;
  verifiedLotsVoted: number;
  requiredQuorumPercent: number;
  resultsCertified: boolean;
  posts: IElectionPost[];
  certification: IElectionCertification | null;
}

export interface IGetElectionResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IElection | null;
}

export interface IStartVotingPayload {
  title: string;
  durationPreset: string;
  closesAt: string;
  minimumQuorumPercent: number;
  resetBallots: boolean;
  sendUrgentNotice: boolean;
  announcementMessage: string;
}

export interface IAddCandidatePayload {
  postId: string;
  fullName: string;
  lot: string;
  background: string;
  pillars: string[];
  statement: string;
}

export interface IUpdateElectionStagePayload {
  stage: ElectionStage;
}

/** Row of GET /v1/meetings and the data of GET /v1/meetings/:id */
export interface IMeeting {
  id: number;
  community_id: number;
  meeting_title: string;
  /** Free text on the backend (e.g. "AGM"); see MEETING_CLASSIFICATIONS. */
  meeting_classification: string;
  meeting_link: string | null;
  meeting_date: string;
  /** "09:10:00" */
  meeting_start: string;
  meeting_end: string;
  location: string;
  agenda: string[];
  created_at: string;
  updated_at: string;
  online_count: number;
  in_person_count: number;
  proxy_count: number;
  cancelled_count: number;
  has_responded?: boolean;
}

export interface IGetMeetingsArgs {
  page: number;
  per_page: number;
  search?: string;
}

/** Row of GET /v1/document-library and the data of GET /v1/document-library/:id */
export interface IGovernanceDocument {
  id: number;
  community_id: number;
  document_title: string;
  /** Absolute file URL. */
  attachment: string;
  created_at: string;
  updated_at: string;
}

export interface IGetGovernanceDocumentsArgs {
  page: number;
  per_page: number;
  search?: string;
}

