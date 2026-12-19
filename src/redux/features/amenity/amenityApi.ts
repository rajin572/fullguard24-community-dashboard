import {
  IApiResponse,
  ILaravelPage,
  IAmenity,
  IAmenityBlockedDate,
  IAmenityBooking,
  CalendarBookingsByDay,
  IAmenityCount,
  IAmenityDetails,
  IGetAmenitiesArgs,
  IGetAmenityBookingsArgs,
  IGetBlockedDatesArgs,
  IGetCalendarBookingsArgs,
} from "@/types";
import { getCreatorScope } from "@/utils/authSession";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

// community_id is added to every GET by baseQuery; creator_id only for a community_user.
const amenityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /v1/amenities?page=&per_page=&search=&status=&category=&creator_id=
    getAmenities: builder.query<IApiResponse<ILaravelPage<IAmenity>>, IGetAmenitiesArgs>({
      query: (params) => ({ url: "/v1/amenities", method: "GET", params: { ...params, ...getCreatorScope() } }),
      providesTags: [tagTypes.amenity],
    }),

    // GET /v1/amenity-count?creator_id=
    getAmenityCount: builder.query<IApiResponse<IAmenityCount>, void>({
      query: () => ({ url: "/v1/amenity-count", method: "GET", params: getCreatorScope() }),
      providesTags: [tagTypes.amenity],
    }),

    // GET /v1/amenity-categories?creator_id=  (filter options only)
    getAmenityCategories: builder.query<IApiResponse<string[]>, void>({
      query: () => ({ url: "/v1/amenity-categories", method: "GET", params: getCreatorScope() }),
      providesTags: [tagTypes.amenity],
    }),

    // GET /v1/amenities/:id?date=  (with a date, each slot carries status / is_available)
    getAmenityDetails: builder.query<IApiResponse<IAmenityDetails>, { id: number; date?: string }>({
      query: ({ id, date }) => ({ url: `/v1/amenities/${id}`, method: "GET", params: { date } }),
      providesTags: [tagTypes.amenity],
    }),

    // POST /v1/amenities  (form-data from buildAmenityFormData)
    createAmenity: builder.mutation({
      query: (req: { body: FormData }) => ({ url: "/v1/amenities", method: "POST", body: req.body }),
      invalidatesTags: [tagTypes.amenity],
    }),

    // POST /v1/amenities/:id with _method=PUT  (form-data)
    updateAmenity: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/amenities/${req.params.id}`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    // PUT /v1/amenities/:id/status  (toggles active / inactive)
    toggleAmenityStatus: builder.mutation({
      query: (req: { params: { id: number } }) => ({
        url: `/v1/amenities/${req.params.id}/status`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    // GET /v1/booking-and-reservations?page=&per_page=&search=&booking_status=&date=&creator_id=
    getAmenityBookings: builder.query<IApiResponse<ILaravelPage<IAmenityBooking>>, IGetAmenityBookingsArgs>({
      query: (params) => ({
        url: "/v1/booking-and-reservations",
        method: "GET",
        params: { ...params, ...getCreatorScope() },
      }),
      providesTags: [tagTypes.amenity],
    }),

    // PUT /v1/booking-mark-completed/:id
    markBookingCompleted: builder.mutation({
      query: (req: { params: { id: number } }) => ({
        url: `/v1/booking-mark-completed/${req.params.id}`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    // POST /v1/amenity-bookings/:id  (cancels the booking)
    cancelAmenityBooking: builder.mutation({
      query: (req: { params: { id: number } }) => ({
        url: `/v1/amenity-bookings/${req.params.id}`,
        method: "POST",
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    // POST /v1/amenity_booking/:id/record-office-payment
    // form-data: amount_received, offline_payment_type (cash | bank_transfer | cheque), receipt_no, payment_date, note
    recordOfficePayment: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/amenity_booking/${req.params.id}/record-office-payment`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    // GET /v1/bookings/calendar?start_date=&end_date=&amenity_id=&status=&creator_id=
    getCalendarBookings: builder.query<IApiResponse<CalendarBookingsByDay>, IGetCalendarBookingsArgs>({
      query: (params) => ({
        url: "/v1/bookings/calendar",
        method: "GET",
        params: { ...params, ...getCreatorScope() },
      }),
      providesTags: [tagTypes.amenity],
    }),

    // GET /v1/amenities/:id/blocked-dates?page=&per_page=&month=
    getBlockedDates: builder.query<IApiResponse<ILaravelPage<IAmenityBlockedDate>>, IGetBlockedDatesArgs>({
      query: ({ amenityId, ...params }) => ({
        url: `/v1/amenities/${amenityId}/blocked-dates`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.amenity],
    }),

    // POST /v1/amenities/:id/block  (form-data: blocked_date, slot_name, reason)
    blockAmenitySlot: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/amenities/${req.params.id}/block`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.amenity],
    }),

    // DELETE /v1/amenities/release/:blockId
    releaseAmenityBlock: builder.mutation({
      query: (req: { params: { blockId: number } }) => ({
        url: `/v1/amenities/release/${req.params.blockId}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.amenity],
    }),
  }),
});

export const {
  useGetAmenitiesQuery,
  useGetAmenityCountQuery,
  useGetAmenityCategoriesQuery,
  useGetAmenityDetailsQuery,
  useCreateAmenityMutation,
  useUpdateAmenityMutation,
  useToggleAmenityStatusMutation,
  useGetAmenityBookingsQuery,
  useMarkBookingCompletedMutation,
  useCancelAmenityBookingMutation,
  useRecordOfficePaymentMutation,
  useGetCalendarBookingsQuery,
  useGetBlockedDatesQuery,
  useBlockAmenitySlotMutation,
  useReleaseAmenityBlockMutation,
} = amenityApi;

export default amenityApi;
