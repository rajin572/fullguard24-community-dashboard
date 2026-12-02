import * as z from "zod";
import {
  requiredText,
  optionalText,
  phoneNumber,
  optionalPhoneNumber,
  moneyAmount,
  requiredDate,
  wholeNumber,
} from "./common";

// ---------------------------------------------------------------------------
// 1. Employee Form Schema (Add / Edit Employee)
// ---------------------------------------------------------------------------
const optionalEmail = z
  .string()
  .trim()
  .refine((value) => value === "" || z.email().safeParse(value).success, "Enter a valid email address");

const optionalDate = z.date().optional();

/** Jamaican TRN: nine digits, usually written 123-456-789. */
const TRN_PATTERN = /^\d{3}-?\d{3}-?\d{3}$/;

export const employeeFormSchema = z.object({
  // Tab 1: Personal
  fullName: requiredText("Full legal name", 100),
  employeeId: requiredText("Employee ID", 30),
  dateOfBirth: optionalDate,
  gender: z.string(),
  phone: phoneNumber,
  email: optionalEmail,
  residentialAddress: optionalText("Residential address", 150),
  emergencyContactName: optionalText("Emergency contact name", 100),
  emergencyContactRelationship: optionalText("Emergency contact relation", 50),
  emergencyContactPhone: optionalPhoneNumber,

  // Tab 2: Employment
  jobTitle: requiredText("Job title / position", 80),
  department: requiredText("Department", 60),
  employmentType: z.string(),
  employmentStatus: z.string(),
  hireDate: requiredDate("Hire date"),
  supervisor: optionalText("Direct supervisor", 80),
  contractType: z.string(),
  probationEndDate: optionalDate,

  // Tab 3: Pay & Salary
  payType: requiredText("Pay type", 40),
  basicSalary: moneyAmount("Monthly basic salary"),
  payFrequency: z.string(),
  allowances: moneyAmount("Monthly taxable allowances", { allowZero: true }),
  effectiveDate: optionalDate,
  payrollStartDate: optionalDate,
  overtimeEligible: z.boolean(),

  // Tab 4: Banking
  bankName: requiredText("Commercial bank", 80),
  bankBranch: optionalText("Bank branch", 80),
  accountHolderName: requiredText("Account holder name", 100),
  accountNumber: requiredText("Account number", 30).refine(
    (value) => /^\d{6,20}$/.test(value.replace(/[\s-]/g, "")),
    "Account number must be 6 to 20 digits"
  ),
  paymentMethod: z.string(),

  // Tab 5: Jamaican Statutory
  trn: requiredText("TRN", 11).refine((value) => TRN_PATTERN.test(value), "TRN must be 9 digits (e.g. 100-000-000)"),
  nis: requiredText("NIS number", 20),
  nht: optionalText("NHT number", 20),
  taxExemptionStatus: z.string(),
});

/** Fields checked before the modal moves to the next tab. */
export const EMPLOYEE_FORM_STEP_FIELDS = [
  ["fullName", "employeeId", "dateOfBirth", "gender", "phone", "email", "residentialAddress", "emergencyContactName", "emergencyContactRelationship", "emergencyContactPhone"],
  ["jobTitle", "department", "employmentType", "employmentStatus", "hireDate", "supervisor", "contractType", "probationEndDate"],
  ["payType", "basicSalary", "payFrequency", "allowances", "effectiveDate", "payrollStartDate", "overtimeEligible"],
  ["bankName", "bankBranch", "accountHolderName", "accountNumber", "paymentMethod"],
  ["trn", "nis", "nht", "taxExemptionStatus"],
] as const satisfies ReadonlyArray<ReadonlyArray<keyof z.infer<typeof employeeFormSchema>>>;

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
  expiryDate: z.date().optional(),
  /** Files picked in the drop zone (FileWithPreview items from <FormUpload>). */
  file: z
    .array(z.object({ file: z.instanceof(File), preview: z.string() }))
    .min(1, "Attach the PDF, PNG, or DOCX file")
    .max(1, "Upload one file at a time"),
  notes: optionalText("Notes", 500),
});

export type UploadHrDocumentFormValues = z.infer<typeof uploadHrDocumentSchema>;

// ---------------------------------------------------------------------------
// 3. Employee Leave Request Schema
// ---------------------------------------------------------------------------
export const recordLeaveSchema = z
  .object({
    targetEmployee: requiredText("Target employee", 120),
    leaveType: requiredText("Leave type", 80),
    totalDays: wholeNumber("Total days", { min: 1, max: 120 }),
    startDate: requiredDate("Start date"),
    endDate: requiredDate("End date"),
    isPaidLeave: z.boolean(),
    reason: requiredText("Reason for leave", 200),
    supportingDocument: optionalText("Supporting document", 160),
    internalNotes: optionalText("Internal notes", 500),
  })
  .refine((values) => values.endDate >= values.startDate, {
    message: "End date cannot be before the start date",
    path: ["endDate"],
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
