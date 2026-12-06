export interface IVisitorActivityUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
}

export interface IVisitorActivityResident {
  id: number;
  user_id: number;
  lot_number: string;
  street: string;
}

/** Row of GET /v1/community-visitor-activities */
export interface IVisitorActivity {
  id: number;
  user_id: number;
  community_id: number;
  resident_id: number;
  pass_number: string;
  pass_code: string;
  qr_token: string;
  /** Lower case: "guest", "delivery", ... */
  category: string;
  full_name: string;
  phone: string | null;
  avatar: string | null;
  /** "2026-12-06" — the time the resident entered, no time zone. */
  visit_date: string;
  /** "21:59:00" */
  visit_time: string;
  end_date: string;
  end_time: string;
  starts_at: string;
  expires_at: string;
  vehicle_license_plate: string | null;
  notes_for_guard: string | null;
  current_location: string | null;
  /** Lower case: "upcoming", "expired", ... */
  status: string;
  checked_in_at: string | null;
  checked_out_at: string | null;
  cancelled_at: string | null;
  created_at: string;
  updated_at: string;
  user: IVisitorActivityUser | null;
  resident: IVisitorActivityResident | null;
}

export interface IGetVisitorActivityArgs {
  page: number;
  per_page: number;
  search?: string;
  category?: string;
  status?: string;
}
