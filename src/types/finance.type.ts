import { IMeta } from "./common.type";

export type InvoiceStatus = "OVERDUE" | "PAID" | "PENDING" | "CANCELLED";

export interface IInvoiceLineItem {
  description: string;
  amount: number;
}

export interface IInvoice {
  _id: string;
  invoiceNumber: string;
  lot: string;
  residentName: string;
  chargeCategory: string;
  amountJmd: number;
  amountUsd: number;
  dueDate: string;
  status: InvoiceStatus;
  lineItems?: IInvoiceLineItem[];
  notes?: string;
  createdAt?: string;
}

export type VoucherApprovalStatus =
  | "PAID & DISBURSED"
  | "AWAITING PRESIDENT"
  | "AWAITING TREASURER"
  | "REJECTED";

export interface IExpenseVoucher {
  _id: string;
  voucherNumber: string;
  contractorName: string;
  contractorSubtitle: string;
  expenseCategory: string;
  amountJmd: number;
  dueDate: string;
  approvalStatus: VoucherApprovalStatus;
  description: string;
  preparedBy?: string;
  treasurerSignoff?: string;
  presidentSignoff?: string;
  bankReference?: string;
  disbursementChannel?: string;
  createdAt?: string;
}

export interface IFinanceStats {
  monthlyDuesCollected: number;
  monthlyDuesTargetPercent: number;
  operatingBalance: number;
  operatingAccountMask: string;
  totalArrears: number;
  delinquentUnitsCount: number;
  totalExpensesDisbursed: number;
  awaitingSignoffCount: number;
  operationalSurplus: number;
}

// API Response Wrappers
export interface IGetInvoicesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IInvoice[];
    meta: IMeta;
  };
}

export interface IGetExpensesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IExpenseVoucher[];
    meta: IMeta;
  };
}

export interface IFinanceFilterArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: string;
  category?: string;
}
