import {
  IGetVerificationListResponse,
  IGetVerificationDetailResponse,
  IApproveVerificationPayload,
  IRejectVerificationPayload,
  IRequestMoreInfoPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetVerificationListArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: string;
}

const verificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVerifications: builder.query<IGetVerificationListResponse, IGetVerificationListArgs | void>({
      query: (params) => ({
        url: "/admin/verifications",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.verification],
    }),

    getVerificationDetails: builder.query<IGetVerificationDetailResponse, string>({
      query: (id) => ({
        url: `/admin/verifications/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.verification],
    }),

    approveVerification: builder.mutation<unknown, { params: { id: string }; body?: IApproveVerificationPayload }>({
      query: ({ params, body }) => ({
        url: `/admin/verifications/${params.id}/approve`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.verification, tagTypes.household, tagTypes.lot],
    }),

    rejectVerification: builder.mutation<unknown, { params: { id: string }; body: IRejectVerificationPayload }>({
      query: ({ params, body }) => ({
        url: `/admin/verifications/${params.id}/reject`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.verification],
    }),

    requestMoreInfo: builder.mutation<unknown, { params: { id: string }; body: IRequestMoreInfoPayload }>({
      query: ({ params, body }) => ({
        url: `/admin/verifications/${params.id}/request-info`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.verification],
    }),

    deleteVerification: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/admin/verifications/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.verification],
    }),
  }),
});

export const {
  useGetVerificationsQuery,
  useGetVerificationDetailsQuery,
  useApproveVerificationMutation,
  useRejectVerificationMutation,
  useRequestMoreInfoMutation,
  useDeleteVerificationMutation,
} = verificationApi;

export default verificationApi;

