/** One attachment shown in the attachment viewer. */
export interface IDocumentProof {
  id: string;
  name: string;
  fileName: string;
  fileSize?: string;
  url?: string;
}

export interface IPendingVerificationUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  created_at: string;
}

/** Row of GET /v1/resident/pending-verification-request */
export interface IPendingVerification {
  id: number;
  user_id: number;
  community_id: number;
  resident_type: string;
  phase: string;
  lot_number: string;
  street: string;
  identities: string[] | null;
  monthly_due_amount: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
  user: IPendingVerificationUser;
}

export interface IGetPendingVerificationsArgs {
  page: number;
  per_page: number;
}

/** PUT /v1/resident/approved/:id?monthly_due_amount= */
export interface IApproveResidentArgs {
  params: { id: number; monthly_due_amount: number };
}

/** PUT /v1/resident/reject/:id?reason= */
export interface IRejectResidentArgs {
  params: { id: number; reason: string };
}
