import { IApiResponse, ILaravelPage } from "./resident.type";

/** `type` query values of GET /v1/notifications/by-type. */
export type NotificationTypeFilter = "notice" | "visitor" | "amenity" | "dues" | "security" | "unread";

/** One row of the notification lists (Laravel database notifications). */
export interface INotification {
  /** UUID */
  id: string;
  /** e.g. "App\\Notifications\\UserRegisteredNotification" */
  type: string;
  notifiable_type: string;
  notifiable_id: number;
  data: {
    title: string;
    body: string;
    /** e.g. "user_registered" */
    type?: string | null;
    /** What it is about, e.g. "resident_verification" (used to open the right page). */
    data?: string | null;
  };
  /** null while unread */
  read_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface INotificationCounts {
  all: number;
  unread: number;
  notices: number;
  visitors: number;
  amenities: number;
  dues: number;
  security: number;
}

export interface IGetNotificationsArgs {
  page?: number;
  per_page?: number;
}

export interface IGetNotificationsByTypeArgs extends IGetNotificationsArgs {
  type: NotificationTypeFilter;
}

export type IGetNotificationsResponse = IApiResponse<ILaravelPage<INotification>>;

export type IGetNotificationsByTypeResponse = IApiResponse<{
  counts: INotificationCounts;
  notifications: ILaravelPage<INotification>;
}>;

/** "9+" once there are more than nine. */
export type IGetUnreadCountResponse = IApiResponse<{ unread_count: number | string }>;
