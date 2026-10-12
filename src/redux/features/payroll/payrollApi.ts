import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";
import {
  IGetEmployeesResponse,
  IGetEmployeeDetailsResponse,
  IGetPayrollRunsResponse,
  IGetTimesheetsResponse,
  IGetLeaveListResponse,
  IGetPayslipsResponse,
  IGetHrDocumentsResponse,
} from "@/types";

interface GetEmployeesArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  department?: string;
  status?: string;
  payType?: string;
}

const payrollApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEmployees: builder.query<IGetEmployeesResponse, GetEmployeesArgs>({
      query: (params) => ({
        url: "/admin/payroll/employees",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.payroll],
    }),

    getEmployeeDetails: builder.query<IGetEmployeeDetailsResponse, string>({
      query: (id) => ({
        url: `/admin/payroll/employees/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.payroll],
    }),

    createEmployee: builder.mutation<unknown, { body: Record<string, unknown> }>({
      query: ({ body }) => ({
        url: "/admin/payroll/employees",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    updateEmployee: builder.mutation<unknown, { params: { id: string }; body: Record<string, unknown> }>({
      query: ({ params, body }) => ({
        url: `/admin/payroll/employees/${params.id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    deleteEmployee: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/admin/payroll/employees/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    getPayrollRuns: builder.query<IGetPayrollRunsResponse, { page?: number; limit?: number }>({
      query: (params) => ({
        url: "/admin/payroll/runs",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.payroll],
    }),

    createPayrollRun: builder.mutation<unknown, { body: Record<string, unknown> }>({
      query: ({ body }) => ({
        url: "/admin/payroll/runs",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    getTimesheets: builder.query<IGetTimesheetsResponse, { page?: number; limit?: number; period?: string }>({
      query: (params) => ({
        url: "/admin/payroll/timesheets",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.payroll],
    }),

    createTimesheet: builder.mutation<unknown, { body: Record<string, unknown> }>({
      query: ({ body }) => ({
        url: "/admin/payroll/timesheets",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    updateTimesheet: builder.mutation<unknown, { params: { id: string }; body: Record<string, unknown> }>({
      query: ({ params, body }) => ({
        url: `/admin/payroll/timesheets/${params.id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    getLeaveList: builder.query<IGetLeaveListResponse, { page?: number; limit?: number }>({
      query: (params) => ({
        url: "/admin/payroll/leave",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.payroll],
    }),

    createLeaveRequest: builder.mutation<unknown, { body: Record<string, unknown> }>({
      query: ({ body }) => ({
        url: "/admin/payroll/leave",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    approvePayrollRun: builder.mutation<unknown, { params: { id: string }; body?: Record<string, unknown> }>({
      query: ({ params, body }) => ({
        url: `/admin/payroll/runs/${params.id}/approve`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    getPayslips: builder.query<IGetPayslipsResponse, { page?: number; limit?: number; period?: string }>({
      query: (params) => ({
        url: "/admin/payroll/payslips",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.payroll],
    }),

    getHrDocuments: builder.query<IGetHrDocumentsResponse, { page?: number; limit?: number; employeeId?: string }>({
      query: (params) => ({
        url: "/admin/payroll/documents",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.payroll],
    }),

    uploadHrDocument: builder.mutation<unknown, { body: FormData }>({
      query: ({ body }) => ({
        url: "/admin/payroll/documents",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),
  }),
});

export const {
  useGetEmployeesQuery,
  useGetEmployeeDetailsQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,
  useGetPayrollRunsQuery,
  useCreatePayrollRunMutation,
  useApprovePayrollRunMutation,
  useGetTimesheetsQuery,
  useCreateTimesheetMutation,
  useUpdateTimesheetMutation,
  useGetLeaveListQuery,
  useCreateLeaveRequestMutation,
  useGetPayslipsQuery,
  useGetHrDocumentsQuery,
  useUploadHrDocumentMutation,
} = payrollApi;

export default payrollApi;

