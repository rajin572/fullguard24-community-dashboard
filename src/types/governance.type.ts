import { IMeta } from "./common.type";

export type NoticePriority = "IMPORTANT" | "SECURITY" | "URGENT" | "GENERAL";

export interface ICommunityNotice {
  _id: string;
  headline: string;
  priority: NoticePriority;
  category: string;
  content: string;
  date: string;
  issuedBy: string;
  senderRole?: string;
  targetPhases: string[];
  targetDescription: string;
  deliveryRate: number;
  status: "Delivered" | "Pending" | "Draft";
  createdAt?: string;
  updatedAt?: string;
}

export interface IActiveUtilityNotice {
  _id: string;
  headline: string;
  description: string;
  estRestoration: string;
  affectedUtility: string;
  isActive: boolean;
  createdAt?: string;
}

export interface IGetCommunityNoticesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ICommunityNotice[];
    meta: IMeta;
  };
}

export interface IGetActiveUtilityNoticeResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IActiveUtilityNotice | null;
}

export interface ICreateNoticePayload {
  headline: string;
  priority: string;
  senderRole: string;
  content: string;
  targetPhases: string[];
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

export type MeetingClassification = "AGM" | "TOWN_HALL" | "EXECUTIVE" | "SPECIAL";

export type MeetingStatus = "Confirmed" | "Pending" | "Cancelled";

export interface IMeeting {
  _id: string;
  classification: MeetingClassification;
  title: string;
  startsAt: string;
  endsAt: string;
  status: MeetingStatus;
  venue: string;
  broadcastLabel: string;
  broadcastUrl: string;
  rsvpInPerson: number;
  rsvpOnline: number;
  agenda: string[];
}

export interface IGetMeetingsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IMeeting[];
    meta: IMeta;
  };
}

export interface ICreateMeetingPayload {
  title: string;
  classification: MeetingClassification;
  startsAt: string;
  endsAt: string;
  venue: string;
  agenda: string[];
}

export type GovernanceDocumentCategory =
  | "BY_LAWS"
  | "SECURITY_RULES"
  | "MEETING_MINUTES";

export interface IGovernanceDocument {
  _id: string;
  title: string;
  category: GovernanceDocumentCategory;
  fileFormat: string;
  fileSize: string;
  addedAt: string;
  fileUrl: string;
  isVerified: boolean;
}

export interface IGetGovernanceDocumentsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IGovernanceDocument[];
    meta: IMeta;
  };
}

export interface IUploadDocumentPayload {
  title: string;
  category: GovernanceDocumentCategory;
  fileFormat: string;
  fileSize: string;
}

export interface IGetGovernanceSummaryResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    meetingsCount: number;
    noticesCount: number;
    documentsCount: number;
  };
}
