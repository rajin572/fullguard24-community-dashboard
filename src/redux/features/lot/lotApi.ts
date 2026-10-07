import {
  IGetLotDetailsResponse,
  IGetLotListArgs,
  IGetLotListResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const lotApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLots: builder.query<IGetLotListResponse, IGetLotListArgs>({
      query: (params) => ({
        url: "/admin/lots",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          phase: params?.phase,
          status: params?.status,
          occupancy: params?.occupancy,
        },
      }),
      providesTags: [tagTypes.lot],
    }),

    getLotDetails: builder.query<IGetLotDetailsResponse, string>({
      query: (lotId) => ({
        url: `/admin/lots/${lotId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.lot],
    }),

    createLot: builder.mutation({
      query: (req) => ({
        url: "/admin/lots",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.lot],
    }),

    updateLot: builder.mutation({
      query: (req) => ({
        url: `/admin/lots/${req.params?.id}`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.lot],
    }),

    deleteLot: builder.mutation({
      query: (req) => ({
        url: `/admin/lots/${req.params?.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.lot],
    }),
  }),
});

export const {
  useGetLotsQuery,
  useGetLotDetailsQuery,
  useCreateLotMutation,
  useUpdateLotMutation,
  useDeleteLotMutation,
} = lotApi;

export default lotApi;

