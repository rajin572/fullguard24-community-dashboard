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

export type ElectionStatus = "upcoming" | "nomination" | "voting_open" | "voting_closed" | "completed";

export type CandidateStatus = "pending" | "approved" | "rejected";

/** Row of GET /v1/community/elections */
export interface IElection {
  id: number;
  community_id: number;
  created_by: number;
  title: string;
  description: string | null;
  /** "2026-12-20T00:00:00.000000Z" (date only, stored as UTC midnight) */
  nomination_starts_at: string;
  nomination_ends_at: string;
  voting_starts_at: string;
  voting_ends_at: string;
  agm_announcement_at: string | null;
  status: ElectionStatus;
  is_result_published: boolean;
  created_at: string;
  updated_at: string;
  positions_count?: number;
  candidates_count: number;
  votes_count: number;
}

export interface IElectionCandidatePosition {
  id: number;
  title: string;
  election_id?: number;
  description?: string | null;
}

/** Candidate as returned by the details, candidate list and candidate details APIs. */
export interface IElectionCandidate {
  id: number;
  election_id: number;
  position_id: number;
  resident_id: number;
  name: string;
  lot_info: string | null;
  /** Absolute URL (a default avatar when none was uploaded). */
  avatar: string | null;
  manifesto_points: string[] | null;
  bio: string | null;
  status: CandidateStatus;
  created_at: string;
  updated_at: string;
  vote_items_count?: number;
  position?: IElectionCandidatePosition;
}

export interface IElectionPosition {
  id: number;
  election_id: number;
  title: string;
  description: string | null;
  max_selections: number;
  sort_order: number;
  candidates: IElectionCandidate[];
}

/** data of GET /v1/community/elections/:id */
export interface IElectionDetails {
  election: IElection & { positions: IElectionPosition[] };
  turnout: {
    eligible_households: number;
    votes_cast: number;
    turnout_percentage: number;
  };
}

/** Row of GET /v1/community/elections/documents/:electionId */
/**
 * Row of GET /v1/community/elections/documents/:electionId.
 * The file field's name isn't confirmed yet (see completed-pages/client-pending-items.md),
 * so every likely name is optional and electionDocumentUrl() picks the one present.
 */
export interface IElectionDocument {
  id: number;
  election_id?: number;
  title: string;
  file?: string | null;
  file_url?: string | null;
  file_path?: string | null;
  path?: string | null;
  url?: string | null;
  attachment?: string | null;
  file_size?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface IGetElectionsArgs {
  page: number;
  per_page: number;
}

export interface IGetElectionCandidatesArgs {
  electionId: number;
  page: number;
  per_page: number;
  status?: CandidateStatus;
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

