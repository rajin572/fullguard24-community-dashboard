import {
  IApiResponse,
  IApproveResidentArgs,
  IGetPendingVerificationsArgs,
  ILaravelPage,
  IPendingVerification,
  IRejectResidentArgs,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const verificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPendingVerifications: builder.query<
      IApiResponse<ILaravelPage<IPendingVerification>>,
      IGetPendingVerificationsArgs
    >({
      query: ({ page, per_page }) => ({
        url: "/v1/resident/pending-verification-request",
        method: "GET",
        params: { page, per_page },
      }),
      providesTags: [tagTypes.verification],
    }),

    approveResident: builder.mutation<IApiResponse<unknown>, IApproveResidentArgs>({
      query: ({ params }) => ({
        url: `/v1/resident/approved/${params.id}`,
        method: "PUT",
        params: { monthly_due_amount: params.monthly_due_amount },
      }),
      // An approved resident moves from this queue to the residents list.
      invalidatesTags: [tagTypes.verification, tagTypes.resident],
    }),

    rejectResident: builder.mutation<IApiResponse<unknown>, IRejectResidentArgs>({
      query: ({ params }) => ({
        url: `/v1/resident/reject/${params.id}`,
        method: "PUT",
        params: { reason: params.reason },
      }),
      invalidatesTags: [tagTypes.verification],
    }),
  }),
});

export const {
  useGetPendingVerificationsQuery,
  useApproveResidentMutation,
  useRejectResidentMutation,
} = verificationApi;

export default verificationApi;
