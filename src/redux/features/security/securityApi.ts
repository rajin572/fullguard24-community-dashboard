import {
  IApiResponse,
  ILaravelPage,
  IGetIncidentsArgs,
  IGetSosAlertsArgs,
  IGetSecurityOverviewResponse,
  IIncident,
  IIncidentCounts,
  IIncidentDetails,
  ISosAlert,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

// community_id is added to every GET by baseQuery.
const securityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /v1/admin/incident?page=&per_page=&search=&status=  (status: all | pending | in_progress | completed)
    getIncidents: builder.query<
      IApiResponse<{ counts: IIncidentCounts; reports: ILaravelPage<IIncident> }>,
      IGetIncidentsArgs
    >({
      query: (params) => ({ url: "/v1/admin/incident", method: "GET", params }),
      providesTags: [tagTypes.security],
    }),

    // GET /v1/incident/:id  (adds community + activity logs)
    getIncidentDetails: builder.query<IApiResponse<IIncidentDetails>, number>({
      query: (id) => ({ url: `/v1/incident/${id}`, method: "GET" }),
      providesTags: [tagTypes.security],
    }),

    // GET /v1/panic-alerts?page=&per_page=&status=  (status: active | dispatched | resolved | cancelled)
    getSosAlerts: builder.query<IApiResponse<ILaravelPage<ISosAlert>>, IGetSosAlertsArgs>({
      query: (params) => ({ url: "/v1/panic-alerts", method: "GET", params }),
      providesTags: [tagTypes.security],
    }),

    // GET /v1/panic-alerts/:id
    getSosAlertDetails: builder.query<IApiResponse<ISosAlert>, number>({
      query: (id) => ({ url: `/v1/panic-alerts/${id}`, method: "GET" }),
      providesTags: [tagTypes.security],
    }),

    // TODO: Security Overview has no API yet; this URL is a placeholder.
    getSecurityOverview: builder.query<IGetSecurityOverviewResponse, void>({
      query: () => ({ url: "/admin/security/overview", method: "GET" }),
      providesTags: [tagTypes.security],
    }),
  }),
});

export const {
  useGetIncidentsQuery,
  useGetIncidentDetailsQuery,
  useGetSosAlertsQuery,
  useGetSosAlertDetailsQuery,
  useGetSecurityOverviewQuery,
} = securityApi;

export default securityApi;
