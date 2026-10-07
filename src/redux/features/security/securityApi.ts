import {
  IGetIncidentListResponse,
  IGetIncidentDetailResponse,
  IGetSosAlertsResponse,
  IGetSecurityOverviewResponse,
  IUpdateIncidentStatusPayload,
  IResolveSosAlertPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetIncidentListArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  category?: string;
  status?: string;
}

const securityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getIncidents: builder.query<IGetIncidentListResponse, IGetIncidentListArgs | void>({
      query: (params) => ({
        url: "/admin/security/incidents",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          category: params?.category,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.security],
    }),

    getIncidentById: builder.query<IGetIncidentDetailResponse, string>({
      query: (id) => ({
        url: `/admin/security/incidents/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.security],
    }),

    updateIncidentStatus: builder.mutation<
      { success: boolean; message: string },
      { id: string; body: IUpdateIncidentStatusPayload }
    >({
      query: ({ id, body }) => ({
        url: `/admin/security/incidents/${id}/status`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.security],
    }),

    getSosAlerts: builder.query<IGetSosAlertsResponse, { status?: string } | void>({
      query: (params) => ({
        url: "/admin/security/sos-alerts",
        method: "GET",
        params: {
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.security],
    }),

    resolveSosAlert: builder.mutation<
      { success: boolean; message: string },
      { id: string; body: IResolveSosAlertPayload }
    >({
      query: ({ id, body }) => ({
        url: `/admin/security/sos-alerts/${id}/resolve`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.security],
    }),

    getSecurityOverview: builder.query<IGetSecurityOverviewResponse, void>({
      query: () => ({
        url: "/admin/security/overview",
        method: "GET",
      }),
      providesTags: [tagTypes.security],
    }),
  }),
});

export const {
  useGetIncidentsQuery,
  useGetIncidentByIdQuery,
  useUpdateIncidentStatusMutation,
  useGetSosAlertsQuery,
  useResolveSosAlertMutation,
  useGetSecurityOverviewQuery,
} = securityApi;

export default securityApi;

