import {
  IApiResponse,
  IGetVendorsArgs,
  IGetWorkOrdersArgs,
  ILaravelPage,
  IVendor,
  IWorkOrder,
  IWorkOrderDetails,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

// community_id is added to every GET by baseQuery (API_INTEGRATION_RULES.md).
const maintenanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /v1/work-orders?page=&per_page=&search=&category=&status=
    getWorkOrders: builder.query<IApiResponse<ILaravelPage<IWorkOrder>>, IGetWorkOrdersArgs>({
      query: (params) => ({ url: "/v1/work-orders", method: "GET", params }),
      providesTags: [tagTypes.maintenance],
    }),

    // GET /v1/maintenance-requests/:id
    getWorkOrderDetails: builder.query<IApiResponse<IWorkOrderDetails>, number>({
      query: (id) => ({ url: `/v1/maintenance-requests/${id}`, method: "GET" }),
      providesTags: [tagTypes.maintenance],
    }),

    // POST /v1/work-orders  (form-data)
    addWorkOrder: builder.mutation({
      query: (req: { body: FormData }) => ({
        url: "/v1/work-orders",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.maintenance, tagTypes.vendor],
    }),

    // POST /v1/work-orders/:id/assign-vendor  (form-data: vendor_id)
    assignWorkOrderVendor: builder.mutation({
      query: (req: { params: { id: number }; body: FormData }) => ({
        url: `/v1/work-orders/${req.params.id}/assign-vendor`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.maintenance, tagTypes.vendor],
    }),

    // POST /v1/work-orders/:id/resolve
    resolveWorkOrder: builder.mutation({
      query: (req: { params: { id: number } }) => ({
        url: `/v1/work-orders/${req.params.id}/resolve`,
        method: "POST",
      }),
      invalidatesTags: [tagTypes.maintenance, tagTypes.vendor],
    }),

    // GET /v1/vendors?page=&per_page=&status=&search=
    getVendors: builder.query<IApiResponse<ILaravelPage<IVendor>>, IGetVendorsArgs>({
      query: (params) => ({ url: "/v1/vendors", method: "GET", params }),
      providesTags: [tagTypes.vendor],
    }),

    // POST /v1/vendors  (form-data)
    addVendor: builder.mutation({
      query: (req: { body: FormData }) => ({
        url: "/v1/vendors",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.vendor],
    }),

    // PUT /v1/vendors/:id/toggle-status
    toggleVendorStatus: builder.mutation({
      query: (req: { params: { id: number } }) => ({
        url: `/v1/vendors/${req.params.id}/toggle-status`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.vendor],
    }),
  }),
});

export const {
  useGetWorkOrdersQuery,
  useGetWorkOrderDetailsQuery,
  useAddWorkOrderMutation,
  useAssignWorkOrderVendorMutation,
  useResolveWorkOrderMutation,
  useGetVendorsQuery,
  useAddVendorMutation,
  useToggleVendorStatusMutation,
} = maintenanceApi;

export default maintenanceApi;
