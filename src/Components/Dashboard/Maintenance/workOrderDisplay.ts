import { WorkOrderPriority, WorkOrderStatus } from "@/types";

/** Category is free text in the API; these are the options offered in the dashboard. */
export const WORK_ORDER_CATEGORIES = [
  "Street Lighting",
  "Gate & Access Barrier",
  "Plumbing",
  "Electrical",
  "Grounds & Landscaping",
] as const;

export const WORK_ORDER_PRIORITIES: { value: WorkOrderPriority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

export const WORK_ORDER_STATUSES: { value: WorkOrderStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "requires_action", label: "Requires Action" },
  { value: "submitted", label: "Submitted" },
  { value: "completed", label: "Completed" },
];

const STATUS_BADGE: Record<WorkOrderStatus, string> = {
  pending: "bg-white/5 text-[#9fb3cf] border-white/10",
  in_progress: "bg-[#2061ef]/15 text-[#60a5fa] border-[#2061ef]/30",
  requires_action: "bg-red-500/15 text-red-300 border-red-500/30",
  submitted: "bg-[#eab308]/15 text-[#facc15] border-[#eab308]/30",
  completed: "bg-[#11c186]/15 text-[#11c186] border-[#11c186]/30",
};

export const workOrderStatusLabel = (status: string) =>
  WORK_ORDER_STATUSES.find((item) => item.value === status)?.label ?? status.replace(/_/g, " ");

export const workOrderStatusBadge = (status: string) =>
  STATUS_BADGE[status as WorkOrderStatus] ?? STATUS_BADGE.pending;

export const workOrderPriorityLabel = (priority: string) =>
  WORK_ORDER_PRIORITIES.find((item) => item.value === priority)?.label ?? priority;

export const isUrgentPriority = (priority: string) => priority === "high" || priority === "critical";
