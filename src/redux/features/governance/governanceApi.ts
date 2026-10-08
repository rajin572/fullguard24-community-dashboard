import {
  IGetCommunityNoticesResponse,
  IGetActiveUtilityNoticeResponse,
  ICreateNoticePayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface GetNoticesArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  category?: string;
  priority?: string;
}

const governanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Community Notices list
    getCommunityNotices: builder.query<IGetCommunityNoticesResponse, GetNoticesArgs | void>({
      query: (args) => ({
        url: "/admin/governance/notices",
        method: "GET",
        params: args
          ? {
              page: args.page,
              limit: args.limit,
              searchTerm: args.searchTerm,
              category: args.category,
              priority: args.priority,
            }
          : undefined,
      }),
      providesTags: [tagTypes.governance],
    }),

    // Active Utility Banner
    getActiveUtilityNotice: builder.query<IGetActiveUtilityNoticeResponse, void>({
      query: () => ({
        url: "/admin/governance/utility-notice/active",
        method: "GET",
      }),
      providesTags: [tagTypes.governance],
    }),

    // Dismiss Utility Banner
    dismissUtilityNotice: builder.mutation<any, { id: string }>({
      query: ({ id }) => ({
        url: `/admin/governance/utility-notice/${id}/dismiss`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    // Compose / Dispatch new Notice Broadcast
    createNotice: builder.mutation<any, { body: ICreateNoticePayload }>({
      query: ({ body }) => ({
        url: "/admin/governance/notices",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    // Resend Push Alert for a notice
    resendPushAlert: builder.mutation<any, { id: string }>({
      query: ({ id }) => ({
        url: `/admin/governance/notices/${id}/resend`,
        method: "POST",
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    // Delete a notice
    deleteNotice: builder.mutation<any, { id: string }>({
      query: ({ id }) => ({
        url: `/admin/governance/notices/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.governance],
    }),
  }),
});

export const {
  useGetCommunityNoticesQuery,
  useGetActiveUtilityNoticeQuery,
  useDismissUtilityNoticeMutation,
  useCreateNoticeMutation,
  useResendPushAlertMutation,
  useDeleteNoticeMutation,
} = governanceApi;

export default governanceApi;

