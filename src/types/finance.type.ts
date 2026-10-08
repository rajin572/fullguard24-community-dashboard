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

export type PaymentMethod =
  | "Lynk"
  | "NCB PayExpress"
  | "WiPay"
  | "Manual Bank Transfer"
  | "eZeePayments"
  | string;

export type SettlementStatus = "Settled" | "Pending" | "Failed";

export interface IPaymentRecord {
  _id: string;
  paymentRef: string;
  payerName: string;
  lot: string;
  amountJmd: number;
  paymentMethod: PaymentMethod;
  dateTime: string;
  reference: string;
  settlementStatus: SettlementStatus;
  bankReference?: string;
  notes?: string;
}

export type DelinquencyPlanStatus =
  | "PROMISE TO PAY"
  | "REMINDER SENT"
  | "LEGAL ESCALATION"
  | "DEFAULT";

export interface IDelinquencyRecord {
  _id: string;
  lotNumber: string;
  homeownerName: string;
  phone: string;
  outstandingAmountJmd: number;
  daysOverdue: number;
  lastPayment: string;
  planStatus: DelinquencyPlanStatus;
  promiseDate?: string;
  promisedAmountJmd?: number;
  promiseNotes?: string;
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

export interface IFeeSchedule {
  standardResidentialMonthlyFee: number;
  latePaymentAdminFee: number;
  clubhouseRentalFee: number;
  clubhouseSecurityDeposit: number;
  rfidTagFee: number;
  currency?: string;
  lastUpdated?: string;
}

export type ReconciliationStatus =
  | "PENDING PRESIDENT APPROVAL"
  | "APPROVED & CERTIFIED"
  | "IN_PROGRESS";

export interface IBankReconciliation {
  _id: string;
  statementPeriod: string;
  bankName: string;
  accountMask: string;
  status: ReconciliationStatus;
  bankStatementBalance: number;
  generalLedgerBalance: number;
  unreconciledVariance: number;
  treasurerNotes: string;
  preparedBy: string;
  certifiedDate?: string;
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

export interface IGetPaymentsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IPaymentRecord[];
    meta: IMeta;
  };
}

export interface IGetDelinquencyResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IDelinquencyRecord[];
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

export interface IGetFeeScheduleResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IFeeSchedule;
}

export interface IGetReconciliationResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IBankReconciliation[];
}

export interface IFinanceFilterArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: string;
  category?: string;
}
