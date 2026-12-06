/** Envelope every Laravel API response comes in. */
export interface IApiResponse<T> {
  success: boolean;
  status_code: number;
  message: string;
  data: T;
}

/** Laravel LengthAwarePaginator payload (the fields we use). */
export interface ILaravelPage<T> {
  current_page: number;
  data: T[];
  from: number | null;
  to: number | null;
  last_page: number;
  per_page: number;
  total: number;
}

export interface IResidentDuesStatus {
  is_up_to_date: boolean;
  label: string;
  arrears_amount: string;
  currency: string;
}

/** Row of GET /v1/resident. */
export interface IResidentListItem {
  id: number;
  user_id: number;
  name: string;
  lot_badge: string;
  lot_number: string;
  street: string;
  phase: string;
  email: string;
  phone: string | null;
  address_line: string;
  resident_type: string;
  registered_vehicles_count: number;
  dues_status: IResidentDuesStatus;
  moved_in_at: string;
}

export interface IGetResidentsArgs {
  page: number;
  per_page: number;
  community_id: number;
  search?: string;
}

export interface IResidentUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
}

/** GET /v1/resident/:id */
export interface IResidentDetails {
  id: number;
  user_id: number;
  community_id: number;
  resident_type: string;
  phase: string;
  lot_number: string;
  street: string;
  identities: string | null;
  monthly_due_amount: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
  user: IResidentUser;
}

/** Row of GET /v1/households?resident_id= */
export interface IResidentHouseholdMember {
  id: number;
  resident_id: number;
  user_id: number;
  household_type: string;
  user: IResidentUser;
}

/** Row of GET /v1/vehicles?resident_id= */
export interface IResidentVehicle {
  id: number;
  resident_id: number;
  license_plate: string;
  make_and_model: string;
  color: string | null;
  vehicle_type: string | null;
  attachment: string | null;
}

/** Row of GET /v1/resident-work-orders?resident_id= */
export interface IResidentWorkOrder {
  id: number;
  ticket_number: string;
  issue_title: string;
  category: string;
  subtitle: string;
  status: string;
  status_label: string;
  created_at: string;
}

export interface IResidentInvoice {
  id: number;
  title: string;
  billing_month: string;
  amount: string;
  paid_amount: string;
  remaining_amount: string;
  status: string;
  status_label: string;
  amount_status_label: string;
  due_date: string;
}

/** GET /v1/payments-dues?resident_id= */
export interface IResidentPaymentsDues {
  resident_id: number;
  monthly_assessment: string;
  account_standing: {
    is_paid_in_full: boolean;
    label: string;
    arrears_amount: string;
  };
  recent_invoices: ILaravelPage<IResidentInvoice>;
}

/** Query args shared by the per-resident list endpoints. */
export interface IResidentScopedArgs {
  resident_id: number;
  per_page?: number;
  page?: number;
}
