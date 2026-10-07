import {
  IGetWorkOrderListResponse,
  IGetWorkOrderDetailResponse,
  IGetVendorListResponse,
  IGetSlaPerformanceResponse,
  ICreateWorkOrderPayload,
  ICreateVendorPayload,
  IAssignContractorPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetWorkOrdersArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  category?: string;
  status?: string;
}

export interface IGetVendorsArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  category?: string;
}

const maintenanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getWorkOrders: builder.query<IGetWorkOrderListResponse, IGetWorkOrdersArgs | void>({
      query: (params) => ({
        url: "/admin/maintenance/work-orders",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          category: params?.category,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.maintenance],
    }),

    getWorkOrderById: builder.query<IGetWorkOrderDetailResponse, string>({
      query: (id) => ({
        url: `/admin/maintenance/work-orders/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.maintenance],
    }),

    createWorkOrder: builder.mutation<
      { success: boolean; message: string },
      { body: ICreateWorkOrderPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/maintenance/work-orders",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.maintenance],
    }),

    updateWorkOrderStatus: builder.mutation<
      { success: boolean; message: string },
      { id: string; body: { status: string; notes?: string } }
    >({
      query: ({ id, body }) => ({
        url: `/admin/maintenance/work-orders/${id}/status`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.maintenance],
    }),

    assignContractor: builder.mutation<
      { success: boolean; message: string },
      { id: string; body: IAssignContractorPayload }
    >({
      query: ({ id, body }) => ({
        url: `/admin/maintenance/work-orders/${id}/assign`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.maintenance],
    }),

    getContractorVendors: builder.query<IGetVendorListResponse, IGetVendorsArgs | void>({
      query: (params) => ({
        url: "/admin/maintenance/vendors",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          category: params?.category,
        },
      }),
      providesTags: [tagTypes.maintenance],
    }),

    createContractorVendor: builder.mutation<
      { success: boolean; message: string },
      { body: ICreateVendorPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/maintenance/vendors",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.maintenance],
    }),

    getSlaPerformance: builder.query<IGetSlaPerformanceResponse, void>({
      query: () => ({
        url: "/admin/maintenance/sla-performance",
        method: "GET",
      }),
      providesTags: [tagTypes.maintenance],
    }),
  }),
});

export const {
  useGetWorkOrdersQuery,
  useGetWorkOrderByIdQuery,
  useCreateWorkOrderMutation,
  useUpdateWorkOrderStatusMutation,
  useAssignContractorMutation,
  useGetContractorVendorsQuery,
  useCreateContractorVendorMutation,
  useGetSlaPerformanceQuery,
} = maintenanceApi;

export default maintenanceApi;

