import { IGetDashboardOverviewResponse } from "@/types";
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
  }),
});

export const { useGetDashboardOverviewQuery } = dashboardApi;

export default dashboardApi;
