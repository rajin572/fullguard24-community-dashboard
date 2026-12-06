import {
  IApiResponse,
  IGetResidentsArgs,
  ILaravelPage,
  IResidentDetails,
  IResidentHouseholdMember,
  IResidentListItem,
  IResidentPaymentsDues,
  IResidentScopedArgs,
  IResidentVehicle,
  IResidentWorkOrder,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const residentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /v1/resident?per_page=10&community_id=1&search=
    getResidents: builder.query<IApiResponse<ILaravelPage<IResidentListItem>>, IGetResidentsArgs>({
      query: ({ page, per_page, community_id, search }) => ({
        url: "/v1/resident",
        method: "GET",
        params: { page, per_page, community_id, search: search || undefined },
      }),
      providesTags: [tagTypes.resident],
    }),

    // GET /v1/resident/:id  (Personal Info tab)
    getResidentDetails: builder.query<IApiResponse<IResidentDetails>, number>({
      query: (id) => ({ url: `/v1/resident/${id}`, method: "GET" }),
      providesTags: [tagTypes.resident],
    }),

    // GET /v1/households?resident_id=&per_page=  (Household & Vehicles tab)
    getResidentHouseholds: builder.query<
      IApiResponse<ILaravelPage<IResidentHouseholdMember>>,
      IResidentScopedArgs
    >({
      query: (params) => ({ url: "/v1/households", method: "GET", params }),
      providesTags: [tagTypes.household],
    }),

    // GET /v1/vehicles?resident_id=&per_page=  (Household & Vehicles tab)
    getResidentVehicles: builder.query<
      IApiResponse<ILaravelPage<IResidentVehicle>>,
      IResidentScopedArgs
    >({
      query: (params) => ({ url: "/v1/vehicles", method: "GET", params }),
      providesTags: [tagTypes.resident],
    }),

    // GET /v1/resident-work-orders?resident_id=  (Work Orders tab)
    getResidentWorkOrders: builder.query<
      IApiResponse<ILaravelPage<IResidentWorkOrder>>,
      IResidentScopedArgs
    >({
      query: (params) => ({ url: "/v1/resident-work-orders", method: "GET", params }),
      providesTags: [tagTypes.resident],
    }),

    // GET /v1/payments-dues?resident_id=  (Payments & Dues tab)
    getResidentPaymentsDues: builder.query<IApiResponse<IResidentPaymentsDues>, IResidentScopedArgs>({
      query: (params) => ({ url: "/v1/payments-dues", method: "GET", params }),
      providesTags: [tagTypes.resident],
    }),

    // POST /v1/resident/add-new  (form-data)
    addResident: builder.mutation({
      query: (req: { body: FormData }) => ({
        url: "/v1/resident/add-new",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.resident],
    }),
  }),
});

export const {
  useGetResidentsQuery,
  useGetResidentDetailsQuery,
  useGetResidentHouseholdsQuery,
  useGetResidentVehiclesQuery,
  useGetResidentWorkOrdersQuery,
  useGetResidentPaymentsDuesQuery,
  useAddResidentMutation,
} = residentApi;

export default residentApi;
