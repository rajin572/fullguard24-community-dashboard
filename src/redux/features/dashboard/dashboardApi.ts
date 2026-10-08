import {
  IGetDashboardOverviewResponse,
  IGetOperationalAlertsResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardOverview: builder.query<IGetDashboardOverviewResponse, void>({
      query: () => ({
        url: "/admin/dashboard/overview",
        method: "GET",
      }),
      providesTags: [tagTypes.dashboard],
    }),

    getOperationalAlerts: builder.query<IGetOperationalAlertsResponse, void>({
      query: () => ({
        url: "/admin/dashboard/alerts",
        method: "GET",
      }),
      providesTags: [tagTypes.dashboard],
    }),
  }),
});

export const { useGetDashboardOverviewQuery, useGetOperationalAlertsQuery } = dashboardApi;

export default dashboardApi;
