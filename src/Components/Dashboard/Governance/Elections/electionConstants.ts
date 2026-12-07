import dayjs from "dayjs";
import { getImageUrl } from "@/helpers/config/envConfig";
import { CandidateStatus, ElectionStatus, IElection, IElectionDocument } from "@/types";
import { CreateElectionFormValues } from "@/schemas/createElection";
import { AddCandidateFormValues } from "@/schemas/addCandidate";

export const ELECTION_STATUS_CONFIG: Record<ElectionStatus, { label: string; className: string }> = {
  upcoming: { label: "Upcoming", className: "border-slate-400/50 bg-slate-400/10 text-slate-300" },
  nomination: { label: "Nominations Open", className: "border-indigo-400/60 bg-indigo-500/15 text-indigo-300" },
  voting_open: { label: "Voting Open", className: "border-emerald-500/60 bg-emerald-500/10 text-emerald-400" },
  voting_closed: { label: "Voting Closed", className: "border-amber-500/60 bg-amber-500/10 text-amber-400" },
  completed: { label: "Completed", className: "border-sky-500/60 bg-sky-500/10 text-sky-300" },
};

export const ELECTION_STATUS_OPTIONS = (Object.keys(ELECTION_STATUS_CONFIG) as ElectionStatus[]).map((value) => ({
  value,
  label: ELECTION_STATUS_CONFIG[value].label,
}));

export const CANDIDATE_STATUS_CONFIG: Record<CandidateStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "border-amber-500/60 bg-amber-500/10 text-amber-400" },
  approved: { label: "Approved", className: "border-emerald-500/60 bg-emerald-500/10 text-emerald-400" },
  rejected: { label: "Rejected", className: "border-rose-500/60 bg-rose-500/10 text-rose-400" },
};

export const CANDIDATE_STATUS_TABS: CandidateStatus[] = ["pending", "approved", "rejected"];

/** API dates are date-only values stored as UTC midnight: read the date part so no timezone shifts the day. */
export const electionDay = (value: string) => dayjs(value.slice(0, 10));

export const formatElectionDate = (value: string | null) =>
  value ? electionDay(value).format("MMM D, YYYY") : "—";

export const formatElectionRange = (start: string, end: string) => {
  const from = electionDay(start);
  const to = electionDay(end);
  return from.year() === to.year()
    ? `${from.format("MMM D")} – ${to.format("MMM D, YYYY")}`
    : `${from.format("MMM D, YYYY")} – ${to.format("MMM D, YYYY")}`;
};

/**
 * Candidates can be added only while the election is in "nomination" status and today is
 * inside the nomination window (both days included). Returns why not, or null when allowed.
 */
export const addCandidateBlockedReason = (election: IElection, today = dayjs()): string | null => {
  if (election.status !== "nomination") {
    return "Candidates can only be added while the election status is Nominations Open.";
  }
  if (today.isBefore(electionDay(election.nomination_starts_at), "day")) {
    return `Nominations open on ${formatElectionDate(election.nomination_starts_at)}.`;
  }
  if (today.isAfter(electionDay(election.nomination_ends_at), "day")) {
    return `Nominations closed on ${formatElectionDate(election.nomination_ends_at)}.`;
  }
  return null;
};

export const CREATE_ELECTION_DEFAULT_VALUES: Partial<CreateElectionFormValues> = {
  title: "",
  description: "",
  positions: [{ title: "", description: "" }],
};

const toApiDate = (date: Date) => dayjs(date).format("YYYY-MM-DD");

/** Form-data for POST /v1/community/elections */
export const buildElectionFormData = (values: CreateElectionFormValues, communityId: number) => {
  const formData = new FormData();
  formData.append("community_id", String(communityId));
  formData.append("title", values.title.trim());
  formData.append("description", values.description.trim());
  formData.append("nomination_starts_at", toApiDate(values.nominationStartsAt));
  formData.append("nomination_ends_at", toApiDate(values.nominationEndsAt));
  formData.append("voting_starts_at", toApiDate(values.votingStartsAt));
  formData.append("voting_ends_at", toApiDate(values.votingEndsAt));
  formData.append("agm_announcement_at", toApiDate(values.agmAnnouncementAt));
  values.positions.forEach((position, index) => {
    formData.append(`positions[${index}][title]`, position.title.trim());
    formData.append(`positions[${index}][description]`, position.description.trim());
  });
  return formData;
};

export const ADD_CANDIDATE_DEFAULT_VALUES: AddCandidateFormValues = {
  positionId: "",
  residentId: "",
  name: "",
  lotInfo: "",
  avatar: [],
  manifestoPoints: [{ value: "" }],
  bio: "",
};

/** Form-data for POST /v1/community/elections/:id/candidates */
export const buildCandidateFormData = (values: AddCandidateFormValues) => {
  const formData = new FormData();
  formData.append("position_id", values.positionId);
  formData.append("resident_id", values.residentId);
  formData.append("name", values.name.trim());
  formData.append("lot_info", values.lotInfo.trim());
  if (values.avatar[0]) formData.append("avatar", values.avatar[0].file);
  values.manifestoPoints.forEach(({ value }) => formData.append("manifesto_points[]", value.trim()));
  formData.append("bio", values.bio.trim());
  return formData;
};

/** 1536000 → "1.5 MB" (the upload API takes a display size string). */
export const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1).replace(/\.0$/, "")} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(/\.0$/, "")} MB`;
};

/** The document's file URL, whichever field the API uses; relative paths get the file host. */
export const electionDocumentUrl = (doc: IElectionDocument): string | null => {
  const value = doc.file_url ?? doc.file ?? doc.file_path ?? doc.path ?? doc.url ?? doc.attachment;
  if (!value) return null;
  return /^(https?:|blob:|data:)/i.test(value)
    ? value
    : `${(getImageUrl() ?? "").replace(/\/$/, "")}/${value.replace(/^\//, "")}`;
};

export const getVotePercent = (votes: number, totalVotes: number) =>
  totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
