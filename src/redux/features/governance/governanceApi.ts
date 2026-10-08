import {
  IGetCommunityNoticesResponse,
  IGetActiveUtilityNoticeResponse,
  IGetElectionResponse,
  IGetMeetingsResponse,
  IGetGovernanceDocumentsResponse,
  IGetGovernanceSummaryResponse,
  ICreateNoticePayload,
  IStartVotingPayload,
  IAddCandidatePayload,
  IUpdateElectionStagePayload,
  ICreateMeetingPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetNoticesArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  category?: string;
  priority?: string;
}

export interface IGetMeetingsArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  classification?: string;
}

export interface IGetGovernanceDocumentsArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  category?: string;
}

interface IMutationResponse {
  success: boolean;
  message: string;
}

const governanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getGovernanceSummary: builder.query<IGetGovernanceSummaryResponse, void>({
      query: () => ({
        url: "/admin/governance/summary",
        method: "GET",
      }),
      providesTags: [tagTypes.governance],
    }),

    getCurrentElection: builder.query<IGetElectionResponse, void>({
      query: () => ({
        url: "/admin/governance/elections/current",
        method: "GET",
      }),
      providesTags: [tagTypes.governance],
    }),

    updateElectionStage: builder.mutation<
      IMutationResponse,
      { params: { id: string }; body: IUpdateElectionStagePayload }
    >({
      query: ({ params, body }) => ({
        url: `/admin/governance/elections/${params.id}/stage`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    startVoting: builder.mutation<
      IMutationResponse,
      { params: { id: string }; body: IStartVotingPayload }
    >({
      query: ({ params, body }) => ({
        url: `/admin/governance/elections/${params.id}/start-voting`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    addCandidate: builder.mutation<
      IMutationResponse,
      { params: { id: string }; body: IAddCandidatePayload }
    >({
      query: ({ params, body }) => ({
        url: `/admin/governance/elections/${params.id}/candidates`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    removeCandidate: builder.mutation<
      IMutationResponse,
      { params: { id: string; candidateId: string } }
    >({
      query: ({ params }) => ({
        url: `/admin/governance/elections/${params.id}/candidates/${params.candidateId}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    certifyElectionResults: builder.mutation<
      IMutationResponse,
      { params: { id: string } }
    >({
      query: ({ params }) => ({
        url: `/admin/governance/elections/${params.id}/certify`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    getMeetings: builder.query<IGetMeetingsResponse, IGetMeetingsArgs | void>({
      query: (params) => ({
        url: "/admin/governance/meetings",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          classification: params?.classification,
        },
      }),
      providesTags: [tagTypes.governance],
    }),

    createMeeting: builder.mutation<IMutationResponse, { body: ICreateMeetingPayload }>({
      query: ({ body }) => ({
        url: "/admin/governance/meetings",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    updateMeeting: builder.mutation<
      IMutationResponse,
      { params: { id: string }; body: Partial<ICreateMeetingPayload> }
    >({
      query: ({ params, body }) => ({
        url: `/admin/governance/meetings/${params.id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    deleteMeeting: builder.mutation<IMutationResponse, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/admin/governance/meetings/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    getGovernanceDocuments: builder.query<
      IGetGovernanceDocumentsResponse,
      IGetGovernanceDocumentsArgs | void
    >({
      query: (params) => ({
        url: "/admin/governance/documents",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          category: params?.category,
        },
      }),
      providesTags: [tagTypes.governance],
    }),

    uploadGovernanceDocument: builder.mutation<IMutationResponse, { body: FormData }>({
      query: ({ body }) => ({
        url: "/admin/governance/documents",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    deleteGovernanceDocument: builder.mutation<
      IMutationResponse,
      { params: { id: string } }
    >({
      query: ({ params }) => ({
        url: `/admin/governance/documents/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    getCommunityNotices: builder.query<
      IGetCommunityNoticesResponse,
      IGetNoticesArgs | void
    >({
      query: (params) => ({
        url: "/admin/governance/notices",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          category: params?.category,
          priority: params?.priority,
        },
      }),
      providesTags: [tagTypes.governance],
    }),

    getActiveUtilityNotice: builder.query<IGetActiveUtilityNoticeResponse, void>({
      query: () => ({
        url: "/admin/governance/utility-notice/active",
        method: "GET",
      }),
      providesTags: [tagTypes.governance],
    }),

    createNotice: builder.mutation<IMutationResponse, { body: ICreateNoticePayload }>({
      query: ({ body }) => ({
        url: "/admin/governance/notices",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    resendPushAlert: builder.mutation<IMutationResponse, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/admin/governance/notices/${params.id}/resend`,
        method: "POST",
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    dismissUtilityNotice: builder.mutation<IMutationResponse, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/admin/governance/utility-notice/${params.id}/dismiss`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.governance],
    }),

    deleteNotice: builder.mutation<IMutationResponse, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/admin/governance/notices/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.governance],
    }),
  }),
});

export const {
  useGetGovernanceSummaryQuery,
  useGetCurrentElectionQuery,
  useUpdateElectionStageMutation,
  useStartVotingMutation,
  useAddCandidateMutation,
  useRemoveCandidateMutation,
  useCertifyElectionResultsMutation,
  useGetMeetingsQuery,
  useCreateMeetingMutation,
  useUpdateMeetingMutation,
  useDeleteMeetingMutation,
  useGetGovernanceDocumentsQuery,
  useUploadGovernanceDocumentMutation,
  useDeleteGovernanceDocumentMutation,
  useGetCommunityNoticesQuery,
  useGetActiveUtilityNoticeQuery,
  useCreateNoticeMutation,
  useResendPushAlertMutation,
  useDismissUtilityNoticeMutation,
  useDeleteNoticeMutation,
} = governanceApi;

export default governanceApi;
