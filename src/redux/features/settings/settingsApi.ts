import {
  IGetSettingsSummaryResponse,
  IGetCommunitySettingsResponse,
  IGetSettingsUsersResponse,
  IGetPermissionMatrixResponse,
  IGetAuditLogsResponse,
  IInviteUserPayload,
  IUpdateCommunitySettingsPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetSettingsUsersArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  role?: string;
  status?: string;
}

export interface IGetAuditLogsArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  module?: string;
}

interface IMutationResponse {
  success: boolean;
  message: string;
}

const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSettingsSummary: builder.query<IGetSettingsSummaryResponse, void>({
      query: () => ({
        url: "/admin/settings/summary",
        method: "GET",
      }),
      providesTags: [tagTypes.settings],
    }),

    getCommunitySettings: builder.query<IGetCommunitySettingsResponse, void>({
      query: () => ({
        url: "/admin/settings/community",
        method: "GET",
      }),
      providesTags: [tagTypes.settings],
    }),

    updateCommunitySettings: builder.mutation<
      IMutationResponse,
      { body: IUpdateCommunitySettingsPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/settings/community",
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.settings],
    }),

    getSettingsUsers: builder.query<
      IGetSettingsUsersResponse,
      IGetSettingsUsersArgs | void
    >({
      query: (params) => ({
        url: "/admin/settings/users",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          role: params?.role,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.settings],
    }),

    inviteUser: builder.mutation<IMutationResponse, { body: IInviteUserPayload }>({
      query: ({ body }) => ({
        url: "/admin/settings/users/invite",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.settings],
    }),

    deactivateUser: builder.mutation<IMutationResponse, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/admin/settings/users/${params.id}/deactivate`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.settings],
    }),

    deleteUser: builder.mutation<IMutationResponse, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/admin/settings/users/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.settings],
    }),

    getPermissionMatrix: builder.query<IGetPermissionMatrixResponse, void>({
      query: () => ({
        url: "/admin/settings/permission-matrix",
        method: "GET",
      }),
      providesTags: [tagTypes.settings],
    }),

    getAuditLogs: builder.query<IGetAuditLogsResponse, IGetAuditLogsArgs | void>({
      query: (params) => ({
        url: "/admin/settings/audit-logs",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          module: params?.module,
        },
      }),
      providesTags: [tagTypes.settings],
    }),
  }),
});

export const {
  useGetSettingsSummaryQuery,
  useGetCommunitySettingsQuery,
  useUpdateCommunitySettingsMutation,
  useGetSettingsUsersQuery,
  useInviteUserMutation,
  useDeactivateUserMutation,
  useDeleteUserMutation,
  useGetPermissionMatrixQuery,
  useGetAuditLogsQuery,
} = settingsApi;

export default settingsApi;
