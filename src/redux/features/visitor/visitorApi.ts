import {
  IGetVisitorActivityListResponse,
  IGetVisitorExceptionListResponse,
  IGetWatchlistResponse,
  IResolveExceptionPayload,
  ICreateWatchlistFlagPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetVisitorActivityArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  type?: string;
  status?: string;
}

export interface IGetVisitorExceptionArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: string;
}

const visitorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVisitorActivity: builder.query<IGetVisitorActivityListResponse, IGetVisitorActivityArgs | void>({
      query: (params) => ({
        url: "/admin/visitors/activity",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          type: params?.type,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.visitor],
    }),

    getVisitorExceptions: builder.query<IGetVisitorExceptionListResponse, IGetVisitorExceptionArgs | void>({
      query: (params) => ({
        url: "/admin/visitors/exceptions",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.visitor],
    }),

    getWatchlist: builder.query<IGetWatchlistResponse, { searchTerm?: string } | void>({
      query: (params) => ({
        url: "/admin/visitors/watchlist",
        method: "GET",
        params: {
          searchParams: params?.searchTerm,
        },
      }),
      providesTags: [tagTypes.visitor],
    }),

    resolveException: builder.mutation<unknown, { params: { id: string }; body: IResolveExceptionPayload }>({
      query: ({ params, body }) => ({
        url: `/admin/visitors/exceptions/${params.id}/resolve`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.visitor],
    }),

    createWatchlistFlag: builder.mutation<unknown, { body: ICreateWatchlistFlagPayload }>({
      query: ({ body }) => ({
        url: "/admin/visitors/watchlist",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.visitor],
    }),

    clearWatchlistFlag: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/admin/visitors/watchlist/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.visitor],
    }),
  }),
});

export const {
  useGetVisitorActivityQuery,
  useGetVisitorExceptionsQuery,
  useGetWatchlistQuery,
  useResolveExceptionMutation,
  useCreateWatchlistFlagMutation,
  useClearWatchlistFlagMutation,
} = visitorApi;

export default visitorApi;

