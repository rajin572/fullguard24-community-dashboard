import React, { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { toast } from "sonner";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormCheckbox, FormDatePicker, FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { IPayrollEmployee } from "@/types";
import { cn } from "@/lib/utils";
import { addEmployeeSchema, AddEmployeeFormValues, EMPLOYEE_FORM_STEP_FIELDS, parseMoney } from "@/schemas";
import PayrollModal from "../shared/PayrollModal";
import PayrollFieldLabel from "../shared/PayrollFieldLabel";
import PayrollPillTabs from "../shared/PayrollPillTabs";
import {
  PAYROLL_DATE_CLASS,
  PAYROLL_FIELD_CLASS,
  PAYROLL_FORM_CLASS,
  PAYROLL_MODAL_CANCEL_CLASS,
  PAYROLL_MODAL_PRIMARY_CLASS,
  PAYROLL_MODAL_SECONDARY_CLASS,
  PAYROLL_SELECT_CLASS,
} from "../shared/payrollStyles";
// import { useCreateEmployeeMutation, useUpdateEmployeeMutation } from "@/redux/features/payroll/payrollApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

type EmployeeTab = "personal" | "employment" | "pay" | "banking" | "statutory";

const TABS: { id: EmployeeTab; label: string }[] = [
  { id: "personal", label: "Personal" },
  { id: "employment", label: "Employment" },
  { id: "pay", label: "Pay & Salary" },
  { id: "banking", label: "Banking" },
  { id: "statutory", label: "Jamaican Statutory" },
];

export const EMPLOYEE_GENDER_OPTIONS = ["Male", "Female", "Other"];
export const EMPLOYEE_DEPARTMENT_OPTIONS = [
  "Administration & Management",
  "Grounds & Landscaping",
  "Facilities & Maintenance",
  "Sanitation & Custodial",
  "Security Operations",
  "Finance & Accounts",
];
export const EMPLOYMENT_TYPE_OPTIONS = ["Full-time", "Part-time", "Contract", "Casual"];
export const EMPLOYMENT_STATUS_OPTIONS = ["Active", "On Leave", "Suspended", "Terminated"];
export const CONTRACT_TYPE_OPTIONS = ["Indefinite Permanent", "Fixed Term", "Probationary", "Seasonal"];
export const PAY_TYPE_OPTIONS = ["Monthly Fixed Salary", "Hourly Wage"];
export const PAY_FREQUENCY_OPTIONS = ["Monthly (End of Month)", "Bi-Weekly", "Weekly"];
export const BANK_OPTIONS = [
  "National Commercial Bank (NCB)",
  "Scotiabank Jamaica",
  "JN Bank",
  "Sagicor Bank",
  "First Global Bank",
  "CIBC Caribbean",
];
export const PAYMENT_METHOD_OPTIONS = ["Direct Deposit (ACH)", "Cheque", "Cash"];
export const TAX_EXEMPTION_OPTIONS = [
  "Standard Personal Allowance (J$1,500,096/yr)",
  "Pensioner Allowance",
  "No Allowance (Secondary Employment)",
];

/** Monthly hours used to show the hourly equivalent of a monthly salary. */
const STANDARD_MONTHLY_HOURS = 160;
/** First day of the payroll period the community is currently running. */
const CURRENT_PERIOD_START = new Date(2026, 9, 1);
/** The API assigns the real ID; this is the suggestion shown until it does. */
const NEXT_EMPLOYEE_ID = "PPV2-EMP-0026";

const DEFAULT_VALUES: AddEmployeeFormValues = {
  fullName: "",
  employeeId: NEXT_EMPLOYEE_ID,
  dateOfBirth: new Date(1990, 0, 1),
  gender: "Male",
  phone: "",
  email: "",
  residentialAddress: "Phoenix Park Village 2, St. Catherine",
  emergencyContactName: "",
  emergencyContactRelationship: "",
  emergencyContactPhone: "",

  jobTitle: "",
  department: EMPLOYEE_DEPARTMENT_OPTIONS[0],
  employmentType: "Full-time",
  employmentStatus: "Active",
  hireDate: CURRENT_PERIOD_START,
  supervisor: "Marsha Campbell (Community GM)",
  contractType: "Indefinite Permanent",
  probationEndDate: undefined,

  payType: "Monthly Fixed Salary",
  basicSalary: "150000",
  payFrequency: "Monthly (End of Month)",
  allowances: "0",
  effectiveDate: CURRENT_PERIOD_START,
  payrollStartDate: CURRENT_PERIOD_START,
  overtimeEligible: true,

  bankName: BANK_OPTIONS[0],
  bankBranch: "Portmore MegaMart Branch",
  accountHolderName: "",
  accountNumber: "",
  paymentMethod: "Direct Deposit (ACH)",

  trn: "",
  nis: "",
  nht: "",
  taxExemptionStatus: TAX_EXEMPTION_OPTIONS[0],
};

/** Prefills the form from an employee record when editing. */
const valuesFromEmployee = (employee: IPayrollEmployee): AddEmployeeFormValues => ({
  ...DEFAULT_VALUES,
  fullName: employee.name || `${employee.firstName ?? ""} ${employee.lastName ?? ""}`.trim(),
  employeeId: employee.employeeId,
  dateOfBirth: employee.dateOfBirth ? new Date(employee.dateOfBirth) : undefined,
  gender: employee.gender ?? "Male",
  phone: employee.phone ?? "",
  email: employee.email ?? "",
  residentialAddress: employee.residentialAddress ?? "",
  emergencyContactName: employee.emergencyContact?.name ?? "",
  emergencyContactRelationship: employee.emergencyContact?.relation ?? "",
  emergencyContactPhone: employee.emergencyContact?.phone ?? "",
  jobTitle: employee.position ?? employee.jobTitle ?? "",
  department:
    EMPLOYEE_DEPARTMENT_OPTIONS.find((option) => option.startsWith(employee.department)) ?? employee.department,
  employmentType:
    EMPLOYMENT_TYPE_OPTIONS.find((option) => option.toLowerCase() === employee.employmentType?.toLowerCase()) ??
    "Full-time",
  employmentStatus:
    EMPLOYMENT_STATUS_OPTIONS.find((option) => option.toLowerCase() === employee.status?.toLowerCase()) ?? "Active",
  hireDate: employee.hireDate ? new Date(employee.hireDate) : CURRENT_PERIOD_START,
  supervisor: employee.supervisor ?? DEFAULT_VALUES.supervisor,
  contractType: employee.contractType ?? DEFAULT_VALUES.contractType,
  probationEndDate: employee.probationEndDate ? new Date(employee.probationEndDate) : undefined,
  payType: employee.payType === "Hourly" ? "Hourly Wage" : "Monthly Fixed Salary",
  basicSalary: String(employee.basePayRate ?? employee.payRate ?? ""),
  allowances: String(employee.allowances ?? 0),
  overtimeEligible: employee.overtimeEligible ?? true,
  bankName: employee.bankName ?? employee.bankDetails?.bankName ?? BANK_OPTIONS[0],
  bankBranch: employee.bankBranch ?? employee.bankDetails?.branchName ?? "",
  accountHolderName: employee.accountHolderName ?? "",
  accountNumber: employee.bankDetails?.accountNumber ?? "",
  paymentMethod: employee.paymentMethod ?? DEFAULT_VALUES.paymentMethod,
  trn: employee.trnNumber ?? employee.trn ?? "",
  nis: employee.nisNumber ?? employee.nis ?? "",
  nht: employee.nhtNumber ?? "",
  taxExemptionStatus: employee.taxExemptionStatus ?? DEFAULT_VALUES.taxExemptionStatus,
});

interface AddEmployeeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editEmployee?: IPayrollEmployee | null;
  onSuccess?: () => void;
}

const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({ open, onOpenChange, editEmployee, onSuccess }) => {
  const [activeTab, setActiveTab] = useState<EmployeeTab>("personal");
  const [showAccountNumber, setShowAccountNumber] = useState(false);

  const form = useForm<AddEmployeeFormValues>({
    resolver: zodResolver(addEmployeeSchema),
    defaultValues: DEFAULT_VALUES,
  });
  const { control } = form;
  const basicSalary = useWatch({ control, name: "basicSalary" });

  useEffect(() => {
    if (!open) return;
    form.reset(editEmployee ? valuesFromEmployee(editEmployee) : DEFAULT_VALUES);
    setActiveTab("personal");
    setShowAccountNumber(false);
  }, [editEmployee, open, form]);

  const tabIndex = TABS.findIndex((tab) => tab.id === activeTab);
  const isLastTab = tabIndex === TABS.length - 1;

  const hourlyEquivalent = (() => {
    const salary = parseMoney(basicSalary || "");
    return Number.isFinite(salary) && salary > 0 ? Math.round(salary / STANDARD_MONTHLY_HOURS) : 0;
  })();

  /** Shape the API expects for create / update. */
  const toPayload = (values: AddEmployeeFormValues) => ({
    ...values,
    basicSalary: parseMoney(values.basicSalary),
    allowances: parseMoney(values.allowances),
    dateOfBirth: values.dateOfBirth?.toISOString(),
    hireDate: values.hireDate.toISOString(),
    probationEndDate: values.probationEndDate?.toISOString(),
    effectiveDate: values.effectiveDate?.toISOString(),
    payrollStartDate: values.payrollStartDate?.toISOString(),
    accountNumber: values.accountNumber.replace(/[\s-]/g, ""),
  });

  // TODO: uncomment once the employee endpoints are live.
  /*
  const [createEmployee, { isLoading: isCreating }] = useCreateEmployeeMutation();
  const [updateEmployee, { isLoading: isUpdating }] = useUpdateEmployeeMutation();

  const saveEmployee = async (values: AddEmployeeFormValues) => {
    const body = toPayload(values);
    const res = editEmployee
      ? await tryCatchWrapper(
          updateEmployee,
          { params: { id: editEmployee._id }, body },
          { toastLoadingMessage: "Updating employee...", toastSuccessMessage: "Employee updated successfully" }
        )
      : await tryCatchWrapper(
          createEmployee,
          { body },
          { toastLoadingMessage: "Adding employee...", toastSuccessMessage: "Employee added successfully" }
        );
    return Boolean(res?.success);
  };
  */

  // Local stand-in for saveEmployee above until the API is wired.
  const saveEmployee = async (values: AddEmployeeFormValues) => {
    console.log("Employee payload", toPayload(values));
    toast.success(editEmployee ? "Employee updated successfully" : "Employee added successfully");
    return true;
  };

  /** Moves to the first tab holding an error so the message is visible. */
  const showFirstInvalidTab = () => {
    const errors = form.formState.errors;
    const index = EMPLOYEE_FORM_STEP_FIELDS.findIndex((fields) => fields.some((field) => errors[field]));
    if (index >= 0) setActiveTab(TABS[index].id);
  };

  const handleSave = form.handleSubmit(async (values) => {
    if (!(await saveEmployee(values))) return;
    onSuccess?.();
    onOpenChange(false);
  }, showFirstInvalidTab);

  const handleSaveAndAddAnother = form.handleSubmit(async (values) => {
    if (!(await saveEmployee(values))) return;
    onSuccess?.();
    form.reset(DEFAULT_VALUES);
    setActiveTab("personal");
  }, showFirstInvalidTab);

  const handleNext = async () => {
    const valid = await form.trigger([...EMPLOYEE_FORM_STEP_FIELDS[tabIndex]]);
    if (valid) setActiveTab(TABS[tabIndex + 1].id);
  };

  const footer = (
    <>
      <button type="button" onClick={() => onOpenChange(false)} className={PAYROLL_MODAL_CANCEL_CLASS}>
        Cancel
      </button>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-[9px]">
        <button
          type="button"
          onClick={handleSaveAndAddAnother}
          disabled={form.formState.isSubmitting}
          className={cn(PAYROLL_MODAL_SECONDARY_CLASS, "sm:w-[148px]")}
        >
          Save &amp; Add Another
        </button>
        <button
          type="button"
          onClick={isLastTab ? handleSave : handleNext}
          disabled={form.formState.isSubmitting}
          className={cn(PAYROLL_MODAL_PRIMARY_CLASS, "sm:w-[145px]")}
        >
          {isLastTab ? (
            <>
              <Check className="size-3.5 stroke-[3]" />
              {editEmployee ? "Update Employee" : "Save Employee"}
            </>
          ) : (
            "Next"
          )}
        </button>
      </div>
    </>
  );

  const field = PAYROLL_FIELD_CLASS;
  const select = PAYROLL_SELECT_CLASS;
  const date = PAYROLL_DATE_CLASS;

  return (
    <PayrollModal
      open={open}
      onOpenChange={onOpenChange}
      badge="Phoenix Park Village 2 • Community Corporation"
      title={editEmployee ? "Edit Community Employee" : "Add Community Employee"}
      subtitle="Community staff profile with Jamaican statutory tax, banking, and employment contract parameters."
      footer={footer}
    >
      <ReuseableForm form={form} className={cn(PAYROLL_FORM_CLASS, "pb-[19px]")}>
        <PayrollPillTabs
          tabs={TABS}
          active={activeTab}
          onChange={setActiveTab}
          className="-mx-px border-b border-[#25354d] py-[11px]"
        />

        <div className="pt-[21px]">
          {activeTab === "personal" && (
            <div className="space-y-[13px]">
              <div className="grid items-start gap-[13px] sm:grid-cols-2 sm:gap-x-[11px]">
                <FormInput control={control} name="fullName" label={<PayrollFieldLabel required>Full Legal Name</PayrollFieldLabel>} placeholder="e.g. Marsha Campbell" inputClassName={field} />
                <FormInput control={control} name="employeeId" label={<PayrollFieldLabel required>Employee ID</PayrollFieldLabel>} placeholder="PPV2-EMP-0000" inputClassName={field} />
              </div>
              <div className="grid items-start gap-[13px] sm:grid-cols-3 sm:gap-x-[12px]">
                <FormDatePicker control={control} name="dateOfBirth" label={<PayrollFieldLabel>Date of Birth</PayrollFieldLabel>} placeholder="dd----yyyy" formatString="dd-MMM-yyyy" disableFuture showIcon={false} triggerClassName={date} />
                <FormSelect control={control} name="gender" label={<PayrollFieldLabel>Gender</PayrollFieldLabel>} triggerClassName={select}>
                  {EMPLOYEE_GENDER_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </FormSelect>
                <FormInput control={control} name="phone" type="tel" label={<PayrollFieldLabel required>Primary Phone</PayrollFieldLabel>} placeholder="+1 (876)" inputClassName={field} />
              </div>
              <div className="grid items-start gap-[13px] sm:grid-cols-2 sm:gap-x-[11px]">
                <FormInput control={control} name="email" type="email" label={<PayrollFieldLabel>Work Email</PayrollFieldLabel>} placeholder="m.campbell@ppv2community.org.jm" inputClassName={field} />
                <FormInput control={control} name="residentialAddress" label={<PayrollFieldLabel>Residential Address</PayrollFieldLabel>} placeholder="Street, community, parish" className="sm:max-w-[232px]" inputClassName={field} />
              </div>
              <div className="rounded-[8px] border border-[#1b283d] bg-[#080f21] px-[12px] pt-[6px] pb-[10px]">
                <p className="text-[10.7px] font-bold uppercase leading-3 text-white">Emergency Contact Details</p>
                <div className="mt-[5px] grid gap-[9px] sm:grid-cols-3">
                  <FormInput control={control} name="emergencyContactName" placeholder="Contact Name" inputClassName={field} />
                  <FormInput control={control} name="emergencyContactRelationship" placeholder="Relation (e.g. Spouse, Sibling)" inputClassName={field} />
                  <FormInput control={control} name="emergencyContactPhone" type="tel" placeholder="+1 (876)" inputClassName={field} />
                </div>
              </div>
            </div>
          )}

          {activeTab === "employment" && (
            <div className="space-y-[13px]">
              <div className="grid items-start gap-[13px] sm:grid-cols-2 sm:gap-x-[11px]">
                <FormInput control={control} name="jobTitle" label={<PayrollFieldLabel required>Job Title / Position</PayrollFieldLabel>} placeholder="e.g. Head Groundsman, Maintenance Tech" inputClassName={field} />
                <FormSelect control={control} name="department" label={<PayrollFieldLabel required>Department</PayrollFieldLabel>} triggerClassName={select}>
                  {EMPLOYEE_DEPARTMENT_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </FormSelect>
              </div>
              <div className="grid items-start gap-[13px] sm:grid-cols-3 sm:gap-x-[12px]">
                <FormSelect control={control} name="employmentType" label={<PayrollFieldLabel>Employment Type</PayrollFieldLabel>} triggerClassName={select}>
                  {EMPLOYMENT_TYPE_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </FormSelect>
                <FormSelect control={control} name="employmentStatus" label={<PayrollFieldLabel>Employment Status</PayrollFieldLabel>} triggerClassName={select}>
                  {EMPLOYMENT_STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </FormSelect>
                <FormDatePicker control={control} name="hireDate" label={<PayrollFieldLabel required>Hire Date</PayrollFieldLabel>} placeholder="dd----yyyy" formatString="dd-MMM-yyyy" showIcon={false} triggerClassName={date} />
              </div>
              <div className="grid items-start gap-[13px] sm:grid-cols-3 sm:gap-x-[12px]">
                <FormInput control={control} name="supervisor" label={<PayrollFieldLabel>Direct Supervisor</PayrollFieldLabel>} placeholder="Supervisor name" inputClassName={field} />
                <FormSelect control={control} name="contractType" label={<PayrollFieldLabel>Contract Type</PayrollFieldLabel>} triggerClassName={select}>
                  {CONTRACT_TYPE_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </FormSelect>
                <FormDatePicker control={control} name="probationEndDate" label={<PayrollFieldLabel>Probation End Date</PayrollFieldLabel>} placeholder="dd----yyyy" formatString="dd-MMM-yyyy" showIcon={false} triggerClassName={date} />
              </div>
            </div>
          )}

          {activeTab === "pay" && (
            <div className="space-y-[13px]">
              <div className="grid items-start gap-[13px] sm:grid-cols-3 sm:gap-x-[12px]">
                <FormSelect control={control} name="payType" label={<PayrollFieldLabel required>Pay Type</PayrollFieldLabel>} triggerClassName={select}>
                  {PAY_TYPE_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </FormSelect>
                <div className="flex flex-col gap-[6px]">
                  <FormInput control={control} name="basicSalary" label={<PayrollFieldLabel required>Monthly Basic Salary (JMD)</PayrollFieldLabel>} placeholder="e.g. 150000" inputClassName={field} />
                  <span className="text-[6.5px] leading-[8px] text-[#536987]">
                    Approx. ${hourlyEquivalent.toLocaleString("en-US")} JMD/hr equivalent
                  </span>
                </div>
                <FormSelect control={control} name="payFrequency" label={<PayrollFieldLabel>Pay Frequency</PayrollFieldLabel>} triggerClassName={select}>
                  {PAY_FREQUENCY_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </FormSelect>
              </div>
              <div className="grid items-start gap-[13px] sm:grid-cols-3 sm:gap-x-[12px]">
                <div className="flex flex-col gap-[6px]">
                  <FormInput control={control} name="allowances" label={<PayrollFieldLabel>Monthly Taxable Allowances (JMD)</PayrollFieldLabel>} placeholder="0" inputClassName={field} />
                  <span className="text-[8.5px] leading-[10px] text-[#bfbfbf]">Travel, tool, or on-call stipend</span>
                </div>
                <FormDatePicker control={control} name="effectiveDate" label={<PayrollFieldLabel>Effective Date</PayrollFieldLabel>} placeholder="dd----yyyy" formatString="dd-MMM-yyyy" showIcon={false} triggerClassName={date} />
                <FormDatePicker control={control} name="payrollStartDate" label={<PayrollFieldLabel>Payroll Start Date</PayrollFieldLabel>} placeholder="dd----yyyy" formatString="dd-MMM-yyyy" showIcon={false} triggerClassName={date} />
              </div>
              <div className="flex min-h-[42px] items-center rounded-[8px] border border-[#24364e] bg-[#060b1d] px-[12px] [&_[data-slot=checkbox]]:size-[14px] [&_[data-slot=checkbox]]:rounded-[3px] [&_[data-slot=checkbox][data-state=checked]]:border-[#167af3] [&_[data-slot=checkbox][data-state=checked]]:bg-[#167af3] [&_[data-slot=field]]:items-center [&_[data-slot=field]]:gap-[8px]">
                <FormCheckbox
                  control={control}
                  name="overtimeEligible"
                  label={
                    <span className="text-[8.5px] font-normal leading-[11px] text-[#d7dee9]">
                      <span className="font-semibold text-white">Overtime Eligible</span> under Jamaican Minimum Wage
                      Orders (1.5x regular overtime, 2.0x rest day / gazetted holiday work)
                    </span>
                  }
                />
              </div>
            </div>
          )}

          {activeTab === "banking" && (
            <div className="space-y-[13px]">
              <div className="flex min-h-[58px] items-center justify-between gap-3 rounded-[8px] border border-[#1b283d] bg-[#060b1d] px-[12px]">
                <div>
                  <p className="text-[9px] font-semibold leading-3 text-[#f8fbff]">ACH Direct Deposit Protection</p>
                  <p className="mt-[5px] text-[7.5px] leading-[10px] text-[#7a8ba5]">
                    Sensitive banking credentials masked for data protection compliance
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAccountNumber((value) => !value)}
                  className="inline-flex h-[28px] shrink-0 cursor-pointer items-center gap-[5px] rounded-[7px] border border-[#2e405a] bg-[#1b283d] px-[12px] text-[12px] font-medium text-[#dce6f2] transition-colors hover:bg-[#22324b]"
                >
                  <span className="flex size-[9px] items-center justify-center rounded-full border border-[#dce6f2]">
                    <span className="size-[5px] rounded-full bg-[#dce6f2]" />
                  </span>
                  {showAccountNumber ? "Hide" : "Reveal"}
                </button>
              </div>
              <div className="grid items-start gap-[13px] sm:grid-cols-2 sm:gap-x-[11px]">
                <FormSelect control={control} name="bankName" label={<PayrollFieldLabel required>Commercial Bank</PayrollFieldLabel>} triggerClassName={select}>
                  {BANK_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </FormSelect>
                <FormInput control={control} name="bankBranch" label={<PayrollFieldLabel>Bank Branch</PayrollFieldLabel>} placeholder="e.g. Portmore MegaMart Branch" inputClassName={field} />
              </div>
              <div className="grid items-start gap-[13px] sm:grid-cols-2 sm:gap-x-[11px]">
                <FormInput control={control} name="accountHolderName" label={<PayrollFieldLabel required>Account Holder Name</PayrollFieldLabel>} placeholder="Name on the bank account" inputClassName={field} />
                <FormInput control={control} name="accountNumber" type={showAccountNumber ? "text" : "password"} label={<PayrollFieldLabel required>Account Number</PayrollFieldLabel>} placeholder="••••••••" inputClassName={field} />
              </div>
              <FormSelect control={control} name="paymentMethod" label={<PayrollFieldLabel>Payment Method</PayrollFieldLabel>} triggerClassName={select}>
                {PAYMENT_METHOD_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option}>{option}</SelectItem>
                ))}
              </FormSelect>
            </div>
          )}

          {activeTab === "statutory" && (
            <div className="space-y-[13px]">
              <div className="flex min-h-[40px] items-center gap-[4px] rounded-[8px] border border-[#04584d] bg-[#0d1d29] px-[13px] text-[8.5px] leading-[11px] text-[#aab8ca]">
                <span className="size-[8px] shrink-0 rounded-full border border-[#aab8ca]" />
                All statutory deductions are computed by the Jamaican legal rules engine (PAYE, NIS 3%, NHT 2%, Education
                Tax 2.25%).
              </div>
              <div className="grid items-start gap-[13px] sm:grid-cols-3 sm:gap-x-[12px]">
                <FormInput control={control} name="trn" label={<PayrollFieldLabel required>TRN (Tax Registration No.)</PayrollFieldLabel>} placeholder="100-000-000" inputClassName={field} />
                <FormInput control={control} name="nis" label={<PayrollFieldLabel required>NIS Number</PayrollFieldLabel>} placeholder="N1234567" inputClassName={field} />
                <FormInput control={control} name="nht" label={<PayrollFieldLabel>NHT Number</PayrollFieldLabel>} placeholder="NHT-000000" inputClassName={field} />
              </div>
              <div className="flex flex-col gap-[6px]">
                <FormSelect control={control} name="taxExemptionStatus" label={<PayrollFieldLabel>Statutory Tax Exemption Status</PayrollFieldLabel>} triggerClassName={select}>
                  {TAX_EXEMPTION_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </FormSelect>
                <span className="text-[8.5px] leading-[10px] text-[#bfbfbf]">
                  Under Jamaican Income Tax Act standard threshold applies at J$1,500,096 per year ($125,008/mo).
                </span>
              </div>
            </div>
          )}
        </div>
      </ReuseableForm>
    </PayrollModal>
  );
};

export default AddEmployeeModal;
