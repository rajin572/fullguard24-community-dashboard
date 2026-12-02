import { IMeta } from "./common.type";

export interface IPayrollEmergencyContact {
  name: string;
  relation: string;
  phone: string;
}

export interface IPayrollEmployee {
  _id: string;
  employeeId: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone: string;
  avatarInitials?: string;
  position?: string;
  jobTitle?: string;
  department: string;
  employmentType: string;
  status: string;
  hireDate?: string;
  payType?: "Monthly" | "Hourly" | "Bi-Weekly";
  payRate?: number;
  basePayRate?: number;
  compensationType?: string;
  payFrequency?: string;
  payRateFormatted?: string;
  dateOfBirth?: string;
  gender?: "Male" | "Female" | "Other";
  residentialAddress?: string;
  emergencyContact?: IPayrollEmergencyContact;
  supervisor?: string;
  contractType?: string;
  probationEndDate?: string;
  allowances?: number;
  overtimeEligible?: boolean;
  bankName?: string;
  bankBranch?: string;
  accountHolderName?: string;
  accountNumberMasked?: string;
  paymentMethod?: string;
  trn?: string;
  nis?: string;
  trnNumber?: string;
  nisNumber?: string;
  nhtNumber?: string;
  taxExemptionStatus?: string;
  weeklyHours?: number | string;
  bankDetails?: {
    bankName?: string;
    branchName?: string;
    accountNumber?: string;
    accountType?: string;
  };
}

export interface ISalaryAuditTrailItem {
  _id: string;
  employeeName?: string;
  effectiveDate: string;
  previousRate: string | number;
  newRate?: string | number;
  newCommittedRate?: string;
  rateType?: string;
  changeType?: string;
  approvedBy?: string;
  authorizedBy?: string;
  reason?: string;
  justification?: string;
}

export interface ITimesheetRecord {
  _id: string;
  employeeId: string;
  employeeName?: string;
  date?: string;
  shift?: string;
  payPeriod?: string;
  regularHours: number;
  overtimeHours?: number;
  overtime15x?: number;
  holidayRest20x?: number;
  leaveHours?: number;
  totalHours: number;
  status: string;
  approvedBy?: string;
}

export interface ILeaveBalance {
  _id?: string;
  employeeName?: string;
  leaveType?: string;
  allocatedDays?: number;
  takenDays?: number;
  remainingDays?: number;
  annualVacationDaysLeft?: number;
  annualVacationDaysTotal?: number;
  annualVacationDaysUsed?: number;
  certifiedSickDaysLeft?: number;
  certifiedSickDaysTotal?: number;
  certifiedSickDaysUsed?: number;
  maternityStatus?: string;
  maternityDetails?: string;
}

export interface ILeaveRequestItem {
  _id: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  daysCount: number;
  reason: string;
  status: "APPROVED" | "PENDING" | "REJECTED";
}

export interface IPayslipItem {
  _id: string;
  payslipId: string;
  payslipNumber?: string;
  employeeId: string;
  employeeName: string;
  employeePosition?: string;
  department?: string;
  periodLabel?: string;
  payPeriod: string;
  paymentDate?: string;
  payDate?: string;
  frequency?: string;
  trn?: string;
  nis?: string;
  grossEarnings?: number;
  grossPay?: number;
  basicSalary?: number;
  allowances?: number;
  employeeDeductions?: number;
  totalDeductions?: number;
  payeTax?: number;
  nisDeduction?: number;
  nhtDeduction?: number;
  edTaxDeduction?: number;
  netDisbursed?: number;
  netPay?: number;
  employerBurden?: number;
  employerNis?: number;
  employerNht?: number;
  employerEdTax?: number;
  employerHeart?: number;
  totalEmployerLiability?: number;
  ytdGross?: string;
  ytdPaye?: string;
  ytdNis?: string;
  ytdNht?: string;
  ytdEdTax?: string;
  ytdNetPay?: string;
  disbursementMethod?: string;
  accountMasked?: string;
  bankName?: string;
  status?: string;
}

export interface IHrDocumentItem {
  _id: string;
  employeeId: string;
  employeeName?: string;
  title: string;
  category: string;
  fileSize: string;
  uploadedDate?: string;
  uploadDate?: string;
  status?: string;
  downloadUrl?: string;
  uploadedBy?: string;
  expiryDate?: string;
}

export interface IPayrollRunItem {
  _id: string;
  runCycle: string;
  runNumber?: string;
  period: string;
  payPeriod?: string;
  disbursementDate?: string;
  payDate?: string;
  headcount?: number;
  employeeCount?: number;
  grossWagesJmd?: number;
  totalGrossPay?: number;
  statutoryDeductionsJmd?: number;
  totalDeductions?: number;
  netDisbursedJmd?: number;
  totalNetPay?: number;
  status: string;
  approvedBy?: string;
}

export interface IStatutorySummary {
  taxYear?: string;
  month?: string;
  monthYear?: string;
  filingDueDate?: string;
  filingDeadline?: string;
  status?: string;
  totalPayeTax?: number;
  payeIncomeTax?: number;
  totalNisContribution?: number;
  nisEmployee?: number;
  nisEmployer?: number;
  totalNhtContribution?: number;
  nhtEmployee?: number;
  nhtEmployer?: number;
  totalEducationTax?: number;
  edTaxEmployee?: number;
  edTaxEmployer?: number;
  totalHeartNta?: number;
  heartNta?: number;
  totalCombinedRemittance?: number;
  totalRemittanceDue?: number;
  totalEmployeeDeductions?: number;
  totalEmployerContributions?: number;
  so01FilingStatus?: "ON TRACK" | "OVERDUE" | "SUBMITTED" | string;
}

// API Response interfaces
export interface IGetEmployeesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IPayrollEmployee[];
    meta: IMeta;
  };
}

export interface IGetEmployeeDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IPayrollEmployee;
}

export interface IGetPayrollRunsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IPayrollRunItem[];
    meta: IMeta;
  };
}

export interface IGetTimesheetsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ITimesheetRecord[];
    meta: IMeta;
  };
}

export interface IGetLeaveListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ILeaveRequestItem[];
    meta: IMeta;
  };
}

export interface IGetPayslipsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IPayslipItem[];
    meta: IMeta;
  };
}

export interface IGetHrDocumentsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IHrDocumentItem[];
    meta: IMeta;
  };
}

