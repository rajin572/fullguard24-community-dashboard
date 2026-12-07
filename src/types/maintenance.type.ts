export type WorkOrderPriority = "low" | "medium" | "high" | "critical";

export type WorkOrderStatus =
  | "pending"
  | "in_progress"
  | "requires_action"
  | "submitted"
  | "completed";

export type VendorStatus = "active" | "inactive";

/** Row of GET /v1/vendors */
export interface IVendor {
  id: number;
  community_id: number;
  created_by: number;
  company_name: string;
  service_category: string;
  contact_person: string;
  phone: string;
  email: string;
  status: VendorStatus;
  created_at: string;
  updated_at: string;
  active_work_orders_count: number;
}

export interface IGetVendorsArgs {
  page: number;
  per_page: number;
  status?: VendorStatus | "all";
  search?: string;
}

/** The assigned vendor as embedded in a work order (not the full vendor record). */
export type IWorkOrderVendor = Pick<IVendor, "id" | "company_name" | "contact_person" | "phone">;

export interface IWorkOrderUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
}

/** Row of GET /v1/work-orders */
export interface IWorkOrder {
  id: number;
  ticket_number: string;
  community_id: number;
  user_id: number;
  resident_id: number;
  created_by: number;
  vendor_id: number | null;
  category: string;
  issue_title: string;
  description: string;
  priority: WorkOrderPriority;
  location_details: string;
  /** Absolute URLs; null when the ticket has no photos. */
  attachments: string[] | null;
  status: WorkOrderStatus;
  created_at: string;
  updated_at: string;
  user: IWorkOrderUser | null;
  vendor: IWorkOrderVendor | null;
}

export interface IWorkOrderLog {
  id: number;
  maintenance_request_id: number;
  actor_id: number;
  title: string;
  subtitle: string | null;
  occurred_at: string;
  created_at: string;
  updated_at: string;
}

/** GET /v1/maintenance-requests/:id */
export interface IWorkOrderDetails extends Omit<IWorkOrder, "user"> {
  logs: IWorkOrderLog[];
}

export interface IGetWorkOrdersArgs {
  page: number;
  per_page: number;
  search?: string;
  category?: string;
  status?: WorkOrderStatus;
}
