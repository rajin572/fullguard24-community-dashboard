import {
  IGetElectionResponse,
  IStartVotingPayload,
  IAddCandidatePayload,
  IUpdateElectionStagePayload,
  IApiResponse,
  ILaravelPage,
  IGovernanceDocument,
  ICommunityNotice,
  IMeeting,
  IGetMeetingsArgs,
  IGetCommunityNoticesArgs,
  IGetGovernanceDocumentsArgs,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface IMutationResponse {
  success: boolean;
  message: string;
}

const governanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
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

    // GET /v1/meetings?page=&per_page=&search=  (community_id added by baseQuery)
    getMeetings: builder.query<IApiResponse<ILaravelPage<IMeeting>>, IGetMeetingsArgs>({
      query: (params) => ({ url: "/v1/meetings", method: "GET", params }),
      providesTags: [tagTypes.meeting],
    }),

    // GET /v1/meetings/:id
    getMeetingDetails: builder.query<IApiResponse<IMeeting>, number>({
      query: (id) => ({ url: `/v1/meetings/${id}`, method: "GET" }),
      providesTags: [tagTypes.meeting],
    }),

    // POST /v1/meetings  (form-data from buildMeetingFormData, incl. community_id)
    addMeeting: builder.mutation({
      query: (req: { body: FormData }) => ({ url: "/v1/meetings", method: "POST", body: req.body }),
      invalidatesTags: [tagTypes.meeting],
    }),

    // POST /v1/meetings/:id with _method=PUT  (form-data)
    updateMeeting: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/meetings/${req.params.id}`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.meeting],
    }),

    // DELETE /v1/meetings/:id
    deleteMeeting: builder.mutation({
      query: (req: { params: { id: number } }) => ({ url: `/v1/meetings/${req.params.id}`, method: "DELETE" }),
      invalidatesTags: [tagTypes.meeting],
    }),

    // GET /v1/document-library?page=&per_page=&search=  (community_id added by baseQuery)
    getDocumentLibrary: builder.query<
      IApiResponse<ILaravelPage<IGovernanceDocument>>,
      IGetGovernanceDocumentsArgs
    >({
      query: (params) => ({ url: "/v1/document-library", method: "GET", params }),
      providesTags: [tagTypes.documentLibrary],
    }),

    // GET /v1/document-library/:id
    getDocumentLibraryDetails: builder.query<IApiResponse<IGovernanceDocument>, number>({
      query: (id) => ({ url: `/v1/document-library/${id}`, method: "GET" }),
      providesTags: [tagTypes.documentLibrary],
    }),

    // POST /v1/document-library  (form-data: document_title, attachment)
    addDocument: builder.mutation({
      query: (req: { body: FormData }) => ({
        url: "/v1/document-library",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.documentLibrary],
    }),

    // POST /v1/document-library/:id with _method=PUT  (form-data: document_title, attachment optional)
    updateDocument: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/document-library/${req.params.id}`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.documentLibrary],
    }),

    // DELETE /v1/document-library/:id
    deleteDocument: builder.mutation({
      query: (req: { params: { id: number } }) => ({
        url: `/v1/document-library/${req.params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.documentLibrary],
    }),

    // GET /v1/notices?page=&per_page=&search=&phase=  (community_id added by baseQuery)
    getCommunityNotices: builder.query<IApiResponse<ILaravelPage<ICommunityNotice>>, IGetCommunityNoticesArgs>({
      query: (params) => ({ url: "/v1/notices", method: "GET", params }),
      providesTags: [tagTypes.notice],
    }),

    // GET /v1/notices/:id
    getNoticeDetails: builder.query<IApiResponse<ICommunityNotice>, number>({
      query: (id) => ({ url: `/v1/notices/${id}`, method: "GET" }),
      providesTags: [tagTypes.notice],
    }),

    // POST /v1/notices  (form-data from buildNoticeFormData, incl. community_id)
    addNotice: builder.mutation({
      query: (req: { body: FormData }) => ({ url: "/v1/notices", method: "POST", body: req.body }),
      invalidatesTags: [tagTypes.notice],
    }),

    // POST /v1/notices/:id with _method=PUT  (form-data)
    updateNotice: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/notices/${req.params.id}`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.notice],
    }),

    // DELETE /v1/notices/:id
    deleteNotice: builder.mutation({
      query: (req: { params: { id: number } }) => ({ url: `/v1/notices/${req.params.id}`, method: "DELETE" }),
      invalidatesTags: [tagTypes.notice],
    }),
  }),
});

export const {
  useGetCurrentElectionQuery,
  useUpdateElectionStageMutation,
  useStartVotingMutation,
  useAddCandidateMutation,
  useRemoveCandidateMutation,
  useCertifyElectionResultsMutation,
  useGetMeetingsQuery,
  useGetMeetingDetailsQuery,
  useAddMeetingMutation,
  useUpdateMeetingMutation,
  useDeleteMeetingMutation,
  useGetDocumentLibraryQuery,
  useGetDocumentLibraryDetailsQuery,
  useAddDocumentMutation,
  useUpdateDocumentMutation,
  useDeleteDocumentMutation,
  useGetCommunityNoticesQuery,
  useGetNoticeDetailsQuery,
  useAddNoticeMutation,
  useUpdateNoticeMutation,
  useDeleteNoticeMutation,
} = governanceApi;

export default governanceApi;
