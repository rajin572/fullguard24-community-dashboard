import {
  IGetInvoicesResponse,
  IGetExpensesResponse,
  IInvoice,
  IExpenseVoucher,
  IFinanceStats,
  IFinanceFilterArgs,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const financeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Finance Overview Statistics
    getFinanceStats: builder.query<{ success: boolean; data: IFinanceStats }, void>({
      query: () => ({
        url: "/admin/finance/stats",
        method: "GET",
      }),
      providesTags: [tagTypes.finance],
    }),

    // Invoices Endpoints
    getInvoices: builder.query<IGetInvoicesResponse, IFinanceFilterArgs>({
      query: (params) => ({
        url: "/admin/finance/invoices",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.finance],
    }),

    getInvoiceDetails: builder.query<{ success: boolean; data: IInvoice }, string>({
      query: (id) => ({
        url: `/admin/finance/invoices/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.finance],
    }),

    createInvoice: builder.mutation({
      query: (req) => ({
        url: "/admin/finance/invoices",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.finance],
    }),

    runBatchAssessment: builder.mutation({
      query: (req) => ({
        url: "/admin/finance/invoices/batch-assessment",
        method: "POST",
        body: req?.body,
      }),
      invalidatesTags: [tagTypes.finance],
    }),

    // Expenses / Vendors Endpoints
    getExpenses: builder.query<IGetExpensesResponse, IFinanceFilterArgs>({
      query: (params) => ({
        url: "/admin/finance/expenses",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.finance],
    }),

    getExpenseDetails: builder.query<{ success: boolean; data: IExpenseVoucher }, string>({
      query: (id) => ({
        url: `/admin/finance/expenses/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.finance],
    }),

    createExpenseVoucher: builder.mutation({
      query: (req) => ({
        url: "/admin/finance/expenses",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.finance],
    }),

    signoffExpenseVoucher: builder.mutation({
      query: (req) => ({
        url: `/admin/finance/expenses/${req.params?.id}/signoff`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.finance],
    }),

  }),
});

export const {
  useGetFinanceStatsQuery,
  useGetInvoicesQuery,
  useGetInvoiceDetailsQuery,
  useCreateInvoiceMutation,
  useRunBatchAssessmentMutation,
  useGetExpensesQuery,
  useGetExpenseDetailsQuery,
  useCreateExpenseVoucherMutation,
  useSignoffExpenseVoucherMutation,
} = financeApi;

export default financeApi;

