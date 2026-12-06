import { IApiResponse, IGetVisitorActivityArgs, ILaravelPage, IVisitorActivity } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const visitorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // community_id is added by baseQuery (API_INTEGRATION_RULES.md).
    getVisitorActivity: builder.query<
      IApiResponse<ILaravelPage<IVisitorActivity>>,
      IGetVisitorActivityArgs
    >({
      query: ({ page, per_page, search, category, status }) => ({
        url: "/v1/community-visitor-activities",
        method: "GET",
        params: {
          page,
          per_page,
          search: search || undefined,
          category: category || undefined,
          status: status || undefined,
        },
      }),
      providesTags: [tagTypes.visitor],
    }),
  }),
});

export const { useGetVisitorActivityQuery } = visitorApi;

export default visitorApi;
