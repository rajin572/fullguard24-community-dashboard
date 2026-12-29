import {
  IGetNotificationsArgs,
  IGetNotificationsByTypeArgs,
  IGetNotificationsByTypeResponse,
  IGetNotificationsResponse,
  IGetUnreadCountResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface IMessageResponse {
  success: boolean;
  message: string;
}

const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /v1/notifications?page=&per_page=
    getNotifications: builder.query<IGetNotificationsResponse, IGetNotificationsArgs>({
      query: (params) => ({ url: "/v1/notifications", method: "GET", params }),
      providesTags: [tagTypes.notification],
    }),

    // GET /v1/notifications/by-type?type=notice|visitor|amenity|dues|security|unread&page=&per_page=
    // Also returns the per-type counts.
    getNotificationsByType: builder.query<IGetNotificationsByTypeResponse, IGetNotificationsByTypeArgs>({
      query: (params) => ({ url: "/v1/notifications/by-type", method: "GET", params }),
      providesTags: [tagTypes.notification],
    }),

    // GET /v1/notifications/unread?page=&per_page=
    getUnreadNotifications: builder.query<IGetNotificationsResponse, IGetNotificationsArgs>({
      query: (params) => ({ url: "/v1/notifications/unread", method: "GET", params }),
      providesTags: [tagTypes.notification],
    }),

    // GET /v1/notifications/count → { unread_count: "9+" }
    getUnreadCount: builder.query<IGetUnreadCountResponse, void>({
      query: () => ({ url: "/v1/notifications/count", method: "GET" }),
      providesTags: [tagTypes.notification],
    }),

    // POST /v1/notifications/:id/read
    markNotificationRead: builder.mutation<IMessageResponse, { params: { id: string } }>({
      query: ({ params }) => ({ url: `/v1/notifications/${params.id}/read`, method: "POST" }),
      invalidatesTags: [tagTypes.notification],
    }),

    // POST /v1/notifications/mark-all-read
    markAllNotificationsRead: builder.mutation<IMessageResponse, void>({
      query: () => ({ url: "/v1/notifications/mark-all-read", method: "POST" }),
      invalidatesTags: [tagTypes.notification],
    }),

    // DELETE /v1/notifications/:id
    deleteNotification: builder.mutation<IMessageResponse, { params: { id: string } }>({
      query: ({ params }) => ({ url: `/v1/notifications/${params.id}`, method: "DELETE" }),
      invalidatesTags: [tagTypes.notification],
    }),

    // DELETE /v1/notifications
    deleteAllNotifications: builder.mutation<IMessageResponse, void>({
      query: () => ({ url: "/v1/notifications", method: "DELETE" }),
      invalidatesTags: [tagTypes.notification],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetNotificationsByTypeQuery,
  useGetUnreadNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
  useDeleteNotificationMutation,
  useDeleteAllNotificationsMutation,
} = notificationApi;

export default notificationApi;
