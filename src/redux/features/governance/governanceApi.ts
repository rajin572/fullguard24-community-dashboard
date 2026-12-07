import {
  IApiResponse,
  ILaravelPage,
  IGovernanceDocument,
  ICommunityNotice,
  IMeeting,
  IElection,
  IElectionCandidate,
  IElectionDetails,
  IElectionDocument,
  IGetElectionsArgs,
  IGetElectionCandidatesArgs,
  IGetMeetingsArgs,
  IGetCommunityNoticesArgs,
  IGetGovernanceDocumentsArgs,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const governanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /v1/community/elections?page=&per_page=  (community_id added by baseQuery)
    getElections: builder.query<IApiResponse<ILaravelPage<IElection>>, IGetElectionsArgs>({
      query: (params) => ({ url: "/v1/community/elections", method: "GET", params }),
      providesTags: [tagTypes.election],
    }),

    // GET /v1/community/elections/:id  (election + positions with candidates + turnout)
    getElectionDetails: builder.query<IApiResponse<IElectionDetails>, number>({
      query: (id) => ({ url: `/v1/community/elections/${id}`, method: "GET" }),
      providesTags: [tagTypes.election],
    }),

    // POST /v1/community/elections  (form-data from buildElectionFormData)
    createElection: builder.mutation({
      query: (req: { body: FormData }) => ({ url: "/v1/community/elections", method: "POST", body: req.body }),
      invalidatesTags: [tagTypes.election],
    }),

    // POST /v1/community/elections/:id/status  (form-data: status, is_result_published, _method=PUT)
    updateElectionStatus: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/community/elections/${req.params.id}/status`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.election],
    }),

    // GET /v1/community/elections/candidates/list/:electionId?page=&per_page=&status=
    getElectionCandidates: builder.query<
      IApiResponse<ILaravelPage<IElectionCandidate>>,
      IGetElectionCandidatesArgs
    >({
      query: ({ electionId, ...params }) => ({
        url: `/v1/community/elections/candidates/list/${electionId}`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.election],
    }),

    // GET /v1/community/elections/candidates/:id
    getCandidateDetails: builder.query<IApiResponse<IElectionCandidate>, number>({
      query: (id) => ({ url: `/v1/community/elections/candidates/${id}`, method: "GET" }),
      providesTags: [tagTypes.election],
    }),

    // POST /v1/community/elections/candidates/:id/status  (form-data: status, _method=PUT)
    updateCandidateStatus: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/community/elections/candidates/${req.params.id}/status`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.election],
    }),

    // POST /v1/community/elections/:id/candidates  (form-data from buildCandidateFormData)
    addElectionCandidate: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/community/elections/${req.params.id}/candidates`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.election],
    }),

    // GET /v1/community/elections/documents/:electionId  (not paginated)
    getElectionDocuments: builder.query<IApiResponse<IElectionDocument[]>, number>({
      query: (electionId) => ({ url: `/v1/community/elections/documents/${electionId}`, method: "GET" }),
      providesTags: [tagTypes.election],
    }),

    // POST /v1/community/elections/:id/documents  (form-data: title, file, file_size)
    uploadElectionDocument: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/community/elections/${req.params.id}/documents`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.election],
    }),

    // DELETE /v1/community/elections/documents/:documentId
    deleteElectionDocument: builder.mutation({
      query: (req: { params: { id: number } }) => ({
        url: `/v1/community/elections/documents/${req.params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.election],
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
  useGetElectionsQuery,
  useGetElectionDetailsQuery,
  useCreateElectionMutation,
  useUpdateElectionStatusMutation,
  useGetElectionCandidatesQuery,
  useGetCandidateDetailsQuery,
  useUpdateCandidateStatusMutation,
  useAddElectionCandidateMutation,
  useGetElectionDocumentsQuery,
  useUploadElectionDocumentMutation,
  useDeleteElectionDocumentMutation,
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
