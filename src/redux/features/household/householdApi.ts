import {
  IGetHouseholdDetailsResponse,
  IGetHouseholdListArgs,
  IGetHouseholdListResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const householdApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHouseholds: builder.query<IGetHouseholdListResponse, IGetHouseholdListArgs>({
      query: (params) => ({
        url: "/admin/households",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          phase: params?.phase,
          tenure: params?.tenure,
        },
      }),
      providesTags: [tagTypes.household],
    }),

    getHouseholdDetails: builder.query<IGetHouseholdDetailsResponse, string>({
      query: (id) => ({
        url: `/admin/households/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.household],
    }),

    createHousehold: builder.mutation({
      query: (req) => ({
        url: "/admin/households",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.household, tagTypes.lot],
    }),

    updateHousehold: builder.mutation({
      query: (req) => ({
        url: `/admin/households/${req.params?.id}`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.household, tagTypes.lot],
    }),

    deleteHousehold: builder.mutation({
      query: (req) => ({
        url: `/admin/households/${req.params?.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.household, tagTypes.lot],
    }),
  }),
});

export const {
  useGetHouseholdsQuery,
  useGetHouseholdDetailsQuery,
  useCreateHouseholdMutation,
  useUpdateHouseholdMutation,
  useDeleteHouseholdMutation,
} = householdApi;

export default householdApi;

