import {
  IGetAmenitiesResponse,
  IGetAmenityDetailsResponse,
  IGetReservationsResponse,
  IGetReservationDetailsResponse,
  ICreateAmenityPayload,
  IBlockSlotPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetAmenitiesArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  category?: string;
  status?: string;
}

export interface IGetReservationsArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  amenity?: string;
  status?: string;
  date?: string;
}

const amenityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAmenities: builder.query<IGetAmenitiesResponse, IGetAmenitiesArgs | void>({
      query: (params) => ({
        url: "/admin/amenities",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          category: params?.category,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.amenity],
    }),

    getAmenityById: builder.query<IGetAmenityDetailsResponse, string>({
      query: (id) => ({
        url: `/admin/amenities/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.amenity],
    }),

    createAmenity: builder.mutation<
      { success: boolean; message: string },
      { body: ICreateAmenityPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/amenities",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    updateAmenity: builder.mutation<
      { success: boolean; message: string },
      { params: { id: string }; body: Partial<ICreateAmenityPayload> }
    >({
      query: ({ params, body }) => ({
        url: `/admin/amenities/${params.id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    deleteAmenity: builder.mutation<
      { success: boolean; message: string },
      { params: { id: string } }
    >({
      query: ({ params }) => ({
        url: `/admin/amenities/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    getReservations: builder.query<IGetReservationsResponse, IGetReservationsArgs | void>({
      query: (params) => ({
        url: "/admin/amenities/reservations",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          amenity: params?.amenity,
          status: params?.status,
          date: params?.date,
        },
      }),
      providesTags: [tagTypes.amenity],
    }),

    getReservationById: builder.query<IGetReservationDetailsResponse, string>({
      query: (id) => ({
        url: `/admin/amenities/reservations/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.amenity],
    }),

    approveReservation: builder.mutation<
      { success: boolean; message: string },
      { params: { id: string } }
    >({
      query: ({ params }) => ({
        url: `/admin/amenities/reservations/${params.id}/approve`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    rejectReservation: builder.mutation<
      { success: boolean; message: string },
      { params: { id: string }; body?: { reason?: string } }
    >({
      query: ({ params, body }) => ({
        url: `/admin/amenities/reservations/${params.id}/reject`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    cancelReservation: builder.mutation<
      { success: boolean; message: string },
      { params: { id: string } }
    >({
      query: ({ params }) => ({
        url: `/admin/amenities/reservations/${params.id}/cancel`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    completeReservation: builder.mutation<
      { success: boolean; message: string },
      { params: { id: string } }
    >({
      query: ({ params }) => ({
        url: `/admin/amenities/reservations/${params.id}/complete`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    blockFacilitySlot: builder.mutation<
      { success: boolean; message: string },
      { body: IBlockSlotPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/amenities/block-slot",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    releaseFacilityBlock: builder.mutation<
      { success: boolean; message: string },
      { params: { id: string } }
    >({
      query: ({ params }) => ({
        url: `/admin/amenities/block-slot/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.amenity],
    }),
  }),
});

export const {
  useGetAmenitiesQuery,
  useGetAmenityByIdQuery,
  useCreateAmenityMutation,
  useUpdateAmenityMutation,
  useDeleteAmenityMutation,
  useGetReservationsQuery,
  useGetReservationByIdQuery,
  useApproveReservationMutation,
  useRejectReservationMutation,
  useCancelReservationMutation,
  useCompleteReservationMutation,
  useBlockFacilitySlotMutation,
  useReleaseFacilityBlockMutation,
} = amenityApi;

export default amenityApi;

