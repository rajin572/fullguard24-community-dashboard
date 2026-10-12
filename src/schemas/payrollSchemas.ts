import * as z from "zod";
import { requiredText, optionalText, emailAddress } from "./common";

// ---------------------------------------------------------------------------
// 1. Employee Form Schema (Add / Edit Employee)
// ---------------------------------------------------------------------------
export const employeeFormSchema = z.object({
  // Step 1: Personal
  firstName: requiredText("First name", 60),
  lastName: requiredText("Last name", 60),
  nationalId: optionalText("National ID / Passport", 60),
  trn: requiredText("TRN", 20),
  nis: requiredText("NIS", 20),
  dob: z.any().optional(),
  gender: z.string().optional(),
  phone: requiredText("Phone number", 30),
  email: emailAddress,
  streetAddress: optionalText("Residential street address", 150),
  parish: z.string().optional(),
  emergencyContactName: optionalText("Emergency contact name", 100),
  emergencyContactPhone: optionalText("Emergency contact phone", 30),
  emergencyContactRelationship: optionalText("Emergency contact relationship", 50),

  // Step 2: Employment
  department: requiredText("Department", 60),
  jobTitle: requiredText("Job title", 80),
  employmentType: requiredText("Employment type", 40),
  hireDate: z.any().optional(),
  probationEndDate: z.any().optional(),
  supervisor: optionalText("Supervisor", 80),
  assignedPost: optionalText("Assigned post", 80),
  weeklyHours: z.any().optional(),
  overtimeEligible: z.boolean().optional(),

  // Step 3: Pay & Salary
  compensationType: requiredText("Compensation type", 40),
  basePayRate: z.any().optional(),
  payFrequency: requiredText("Pay frequency", 40),
  standardHoursPerPeriod: z.any().optional(),
  overtimeRate: z.string().optional(),
  holidayOvertimeRate: z.string().optional(),
  housingAllowance: z.any().optional(),
  travelAllowance: z.any().optional(),
  utilityAllowance: z.any().optional(),

  // Step 4: Banking
  disbursementMethod: requiredText("Disbursement method", 40),
  bankName: optionalText("Bank name", 80),
  branchName: optionalText("Branch name", 80),
  accountNumber: optionalText("Account number", 40),
  accountType: optionalText("Account type", 30),
  currency: optionalText("Currency", 10),
  disbursementNotes: optionalText("Disbursement notes", 255),

  // Step 5: Statutory
  claimIncomeTaxThreshold: z.boolean().optional(),
  nisExempt: z.boolean().optional(),
  nhtExempt: z.boolean().optional(),
  edTaxExempt: z.boolean().optional(),
  voluntaryPension: z.any().optional(),
  welfareContribution: z.any().optional(),
});

export const addEmployeeSchema = employeeFormSchema;
export const updateEmployeeSchema = employeeFormSchema.partial();

export type EmployeeFormValues = z.infer<typeof employeeFormSchema>;
export type AddEmployeeFormValues = EmployeeFormValues;
export type UpdateEmployeeFormValues = z.infer<typeof updateEmployeeSchema>;

// ---------------------------------------------------------------------------
// 2. HR & Statutory Document Upload Schema
// ---------------------------------------------------------------------------
export const uploadHrDocumentSchema = z.object({
  targetEmployee: requiredText("Target employee", 120),
  documentTitle: requiredText("Document title", 120),
  category: requiredText("Document category", 80),
  expiryDate: z.any().optional(),
  file: z.any().optional(),
  notes: optionalText("Notes", 500),
});

export type UploadHrDocumentFormValues = z.infer<typeof uploadHrDocumentSchema>;

// ---------------------------------------------------------------------------
// 3. Employee Leave Request Schema
// ---------------------------------------------------------------------------
export const recordLeaveSchema = z.object({
  targetEmployee: requiredText("Target employee", 120),
  leaveType: requiredText("Leave type", 80),
  totalDays: z.number().min(1, "Total days must be at least 1"),
  startDate: z.any().optional(),
  endDate: z.any().optional(),
  isPaidLeave: z.boolean(),
  reason: requiredText("Reason for leave", 200),
  supportingDocument: z.string().optional(),
  internalNotes: optionalText("Internal notes", 500),
});

export type RecordLeaveFormValues = z.infer<typeof recordLeaveSchema>;

// ---------------------------------------------------------------------------
// 4. Timesheet / Attendance Hours Entry Schema
// ---------------------------------------------------------------------------
export const enterHoursSchema = z.object({
  targetEmployee: requiredText("Target employee", 120),
  payPeriod: requiredText("Pay period", 80),
  regularHours: z.number().min(0, "Hours cannot be negative"),
  overtimeHours: z.number().min(0, "Hours cannot be negative"),
  restDayHours: z.number().min(0, "Hours cannot be negative"),
  holidayHours: z.number().min(0, "Hours cannot be negative"),
  approvedLeaveHours: z.number().min(0, "Hours cannot be negative"),
  notes: optionalText("Notes", 500),
});

export const timesheetEntrySchema = enterHoursSchema;

export type EnterHoursFormValues = z.infer<typeof enterHoursSchema>;
export type TimesheetEntryFormValues = EnterHoursFormValues;

// ---------------------------------------------------------------------------
// 5. Payroll Run Creation Schema
// ---------------------------------------------------------------------------
export const createPayrollRunSchema = z.object({
  period: requiredText("Payroll period", 80),
  periodType: requiredText("Period type", 40),
  startDate: z.any().optional(),
  endDate: z.any().optional(),
  notes: optionalText("Notes", 500),
});

export type CreatePayrollRunFormValues = z.infer<typeof createPayrollRunSchema>;

// ---------------------------------------------------------------------------
// 6. Payroll Line-Item Adjustment Schema
// ---------------------------------------------------------------------------
export const adjustPayrollLineItemSchema = z.object({
  employeeId: requiredText("Employee ID", 50),
  grossPay: z.number().min(0, "Gross pay must be non-negative"),
  overtimePay: z.number().min(0).optional(),
  allowances: z.number().min(0).optional(),
  deductions: z.number().min(0).optional(),
  reason: requiredText("Adjustment reason", 200),
});

export type AdjustPayrollLineItemFormValues = z.infer<typeof adjustPayrollLineItemSchema>;
