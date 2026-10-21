import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus, ArrowRight, ArrowLeft, Check, ShieldCheck } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormDatePicker,
  FormTextarea,
  FormCheckbox,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { IPayrollEmployee } from "@/types";
import { cn } from "@/lib/utils";
import { addEmployeeSchema, AddEmployeeFormValues } from "@/schemas";
// import { useCreateEmployeeMutation, useUpdateEmployeeMutation } from "@/redux/features/payroll/payrollApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface AddEmployeeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editEmployee?: IPayrollEmployee | null;
  onSuccess?: () => void;
}

const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({
  open,
  onOpenChange,
  editEmployee,
  onSuccess,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const defaultValues: AddEmployeeFormValues = {
    firstName: "",
    lastName: "",
    nationalId: "",
    trn: "",
    nis: "",
    dob: undefined,
    gender: "Male",
    phone: "",
    email: "",
    streetAddress: "",
    parish: "St. Catherine",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelationship: "",

    department: "Maintenance",
    jobTitle: "",
    employmentType: "Full-Time",
    hireDate: undefined,
    probationEndDate: undefined,
    supervisor: "Operations Manager",
    assignedPost: "Phoenix Park Village 1 Grounds",
    weeklyHours: "40",
    overtimeEligible: true,

    compensationType: "Hourly",
    basePayRate: "1250",
    payFrequency: "Bi-Weekly",
    standardHoursPerPeriod: "80",
    overtimeRate: "1.5x regular base rate",
    holidayOvertimeRate: "2.0x public holiday rate",
    housingAllowance: "0",
    travelAllowance: "0",
    utilityAllowance: "0",

    disbursementMethod: "Direct Bank Deposit",
    bankName: "National Commercial Bank (NCB)",
    branchName: "Portmore Branch (072)",
    accountNumber: "",
    accountType: "Savings",
    currency: "JMD",
    disbursementNotes: "",

    claimIncomeTaxThreshold: true,
    nisExempt: false,
    nhtExempt: false,
    edTaxExempt: false,
    voluntaryPension: "0",
    welfareContribution: "500",
  };

  const form = useForm<AddEmployeeFormValues>({
    resolver: zodResolver(addEmployeeSchema),
    defaultValues,
  });

  useEffect(() => {
    if (editEmployee && open) {
      form.reset({
        ...defaultValues,
        firstName: editEmployee.firstName,
        lastName: editEmployee.lastName,
        email: editEmployee.email,
        phone: editEmployee.phone,
        trn: editEmployee.trn,
        nis: editEmployee.nis,
        department: editEmployee.department,
        jobTitle: editEmployee.jobTitle,
        employmentType: editEmployee.employmentType,
        compensationType: editEmployee.compensationType,
        basePayRate: String(editEmployee.basePayRate),
        payFrequency: editEmployee.payFrequency,
        bankName: editEmployee.bankDetails?.bankName ?? "National Commercial Bank (NCB)",
        accountNumber: editEmployee.bankDetails?.accountNumber ?? "",
        branchName: editEmployee.bankDetails?.branchName ?? "",
      });
      setCurrentStep(1);
    } else if (open) {
      form.reset(defaultValues);
      setCurrentStep(1);
    }
  }, [editEmployee, open]);

  // TODO: wire to useCreateEmployeeMutation or useUpdateEmployeeMutation once endpoints exist.
  /*
  const [createEmployee] = useCreateEmployeeMutation();
  const [updateEmployee] = useUpdateEmployeeMutation();

  const handleApiSubmit = async (values: AddEmployeeFormValues) => {
    const payload = {
      ...values,
      basePayRate: Number(values.basePayRate) || 0,
      weeklyHours: Number(values.weeklyHours) || 40,
    };

    const res = editEmployee
      ? await tryCatchWrapper(
          updateEmployee,
          { params: { id: editEmployee._id }, body: payload },
          { toastLoadingMessage: "Updating staff member...", toastSuccessMessage: "Employee updated successfully" }
        )
      : await tryCatchWrapper(
          createEmployee,
          { body: payload },
          { toastLoadingMessage: "Registering new employee...", toastSuccessMessage: "Employee registered successfully" }
        );

    if (res?.success) {
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const onSubmit = (_values: AddEmployeeFormValues) => {
    // Design phase local fallback
    onOpenChange(false);
    onSuccess?.();
  };

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const stepLabels = [
    { num: 1, label: "Personal" },
    { num: 2, label: "Employment" },
    { num: 3, label: "Pay & Salary" },
    { num: 4, label: "Banking" },
    { num: 5, label: "Statutory" },
  ];

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title=""
      className="bg-[#0c1322] border-white/10 text-white max-w-2xl sm:max-w-3xl p-6 rounded-2xl max-h-[90vh]"
      showCloseButton={false}
      closeButtonClassName="hidden"
      headerClassName="hidden"
      bodyClassName="py-0 px-0 overflow-y-auto"
    >
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[#a855f7]">
              <UserPlus className="size-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {editEmployee ? "Edit Community Employee" : "Add Community Employee"}
              </h2>
              <p className="text-xs text-[#9fb3cf] mt-0.5">
                Create staff personnel record with Jamaican statutory registrations.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="text-xs text-[#9fb3cf] hover:text-white px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {/* 5-Step Indicator Bar */}
        <div className="grid grid-cols-5 gap-2 bg-[#080d19] p-2 rounded-xl border border-white/5">
          {stepLabels.map((s) => {
            const isCompleted = currentStep > s.num;
            const isCurrent = currentStep === s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setCurrentStep(s.num)}
                className={cn(
                  "flex items-center justify-center gap-2 py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                  isCurrent
                    ? "bg-[#a855f7] text-white shadow-md shadow-purple-950/40"
                    : isCompleted
                      ? "bg-purple-900/20 text-purple-300 hover:bg-purple-900/30"
                      : "text-[#9fb3cf]/60 hover:text-white hover:bg-white/5"
                )}
              >
                {isCompleted ? (
                  <Check className="size-3.5 stroke-[3]" />
                ) : (
                  <span>{s.num}.</span>
                )}
                <span className="hidden sm:inline">{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Reuseable Form */}
        <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4">
          {/* STEP 1: PERSONAL DETAILS */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  control={form.control}
                  name="firstName"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">First Name *</span>}
                  placeholder="e.g. Calvin"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormInput
                  control={form.control}
                  name="lastName"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Last Name *</span>}
                  placeholder="e.g. Watson"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormInput
                  control={form.control}
                  name="trn"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">TRN (9 Digits) *</span>}
                  placeholder="123-456-789"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormInput
                  control={form.control}
                  name="nis"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">NIS Number *</span>}
                  placeholder="A-1234567"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormInput
                  control={form.control}
                  name="nationalId"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">National ID / Passport</span>}
                  placeholder="ID-98765432"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormDatePicker
                  control={form.control}
                  name="dob"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Date of Birth</span>}
                  placeholder="Pick date"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                />
                <FormSelect
                  control={form.control}
                  name="gender"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Gender</span>}
                  placeholder="Select Gender"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                >
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </FormSelect>
                <FormSelect
                  control={form.control}
                  name="parish"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Parish of Residence</span>}
                  placeholder="Select Parish"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                >
                  <SelectItem value="St. Catherine">St. Catherine</SelectItem>
                  <SelectItem value="Kingston">Kingston</SelectItem>
                  <SelectItem value="St. Andrew">St. Andrew</SelectItem>
                  <SelectItem value="Clarendon">Clarendon</SelectItem>
                  <SelectItem value="Manchester">Manchester</SelectItem>
                </FormSelect>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  control={form.control}
                  name="phone"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Primary Phone *</span>}
                  placeholder="+1 (876) 555-0142"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormInput
                  control={form.control}
                  name="email"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Email Address *</span>}
                  placeholder="staff@phoenixparkvillage.com"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
              </div>

              <FormInput
                control={form.control}
                name="streetAddress"
                label={<span className="text-xs font-semibold text-[#9fb3cf]">Residential Street Address</span>}
                placeholder="Lot 42, Palm Crescent, Phoenix Park Village 1"
                inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
              />

              <div className="p-3.5 rounded-xl bg-[#080d19] border border-white/5 space-y-3">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
                  Emergency Contact Details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormInput
                    control={form.control}
                    name="emergencyContactName"
                    label={<span className="text-xs text-[#9fb3cf]">Contact Name</span>}
                    placeholder="e.g. Althea Watson"
                    inputClassName="bg-[#0a101f]! border-white/10! text-white! rounded-xl! text-xs! py-2!"
                  />
                  <FormInput
                    control={form.control}
                    name="emergencyContactPhone"
                    label={<span className="text-xs text-[#9fb3cf]">Contact Phone</span>}
                    placeholder="+1 (876) 555-0199"
                    inputClassName="bg-[#0a101f]! border-white/10! text-white! rounded-xl! text-xs! py-2!"
                  />
                  <FormInput
                    control={form.control}
                    name="emergencyContactRelationship"
                    label={<span className="text-xs text-[#9fb3cf]">Relationship</span>}
                    placeholder="e.g. Spouse / Sister"
                    inputClassName="bg-[#0a101f]! border-white/10! text-white! rounded-xl! text-xs! py-2!"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: EMPLOYMENT DETAILS */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormSelect
                  control={form.control}
                  name="department"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Assigned Department *</span>}
                  placeholder="Select Department"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                >
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                  <SelectItem value="Grounds & Landscaping">Grounds &amp; Landscaping</SelectItem>
                  <SelectItem value="Administrative">Administrative</SelectItem>
                  <SelectItem value="Facilities">Facilities</SelectItem>
                  <SelectItem value="Security">Security</SelectItem>
                </FormSelect>
                <FormInput
                  control={form.control}
                  name="jobTitle"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Job Title / Designation *</span>}
                  placeholder="e.g. Lead Maintenance Technician"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormSelect
                  control={form.control}
                  name="employmentType"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Employment Type *</span>}
                  placeholder="Select Type"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                >
                  <SelectItem value="Full-Time">Full-Time Permanent</SelectItem>
                  <SelectItem value="Part-Time">Part-Time</SelectItem>
                  <SelectItem value="Contract">Fixed-Term Contract</SelectItem>
                  <SelectItem value="Casual">Casual Staff</SelectItem>
                </FormSelect>
                <FormDatePicker
                  control={form.control}
                  name="hireDate"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Hire / Commencement Date</span>}
                  placeholder="Pick date"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                />
                <FormDatePicker
                  control={form.control}
                  name="probationEndDate"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Probation End Date</span>}
                  placeholder="Pick date"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  control={form.control}
                  name="supervisor"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Reporting Supervisor / Manager</span>}
                  placeholder="e.g. Facilities Manager / HOA Director"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormInput
                  control={form.control}
                  name="assignedPost"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Assigned Work Post / Area</span>}
                  placeholder="e.g. Phoenix Park Village 1 Central Depot"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <FormInput
                  control={form.control}
                  name="weeklyHours"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Contracted Weekly Hours</span>}
                  placeholder="40"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <div className="pt-5">
                  <FormCheckbox
                    control={form.control}
                    name="overtimeEligible"
                    label={<span className="text-xs text-slate-200">Eligible for Approved Overtime Compensations</span>}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: PAY & SALARY */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormSelect
                  control={form.control}
                  name="compensationType"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Compensation Structure *</span>}
                  placeholder="Select Structure"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                >
                  <SelectItem value="Hourly">Hourly Wage</SelectItem>
                  <SelectItem value="Fixed Salary">Monthly Fixed Salary</SelectItem>
                  <SelectItem value="Bi-Weekly">Bi-Weekly Stipend</SelectItem>
                </FormSelect>
                <FormInput
                  control={form.control}
                  name="basePayRate"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Base Pay Rate (JMD $) *</span>}
                  placeholder="1250.00"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormSelect
                  control={form.control}
                  name="payFrequency"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Pay Frequency *</span>}
                  placeholder="Select Frequency"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                >
                  <SelectItem value="Bi-Weekly">Bi-Weekly (Fortnightly)</SelectItem>
                  <SelectItem value="Monthly">Monthly</SelectItem>
                  <SelectItem value="Weekly">Weekly</SelectItem>
                </FormSelect>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormInput
                  control={form.control}
                  name="standardHoursPerPeriod"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Hours Per Pay Period</span>}
                  placeholder="80"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormInput
                  control={form.control}
                  name="overtimeRate"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Standard Overtime Factor</span>}
                  placeholder="1.5x regular rate"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormInput
                  control={form.control}
                  name="holidayOvertimeRate"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Holiday Overtime Factor</span>}
                  placeholder="2.0x holiday rate"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[#080d19] border border-white/5 space-y-3">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
                  Optional Fixed Monthly Allowances (JMD $)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormInput
                    control={form.control}
                    name="housingAllowance"
                    label={<span className="text-xs text-[#9fb3cf]">Housing Allowance</span>}
                    placeholder="0.00"
                    inputClassName="bg-[#0a101f]! border-white/10! text-white! rounded-xl! text-xs! py-2!"
                  />
                  <FormInput
                    control={form.control}
                    name="travelAllowance"
                    label={<span className="text-xs text-[#9fb3cf]">Travel / Transport</span>}
                    placeholder="0.00"
                    inputClassName="bg-[#0a101f]! border-white/10! text-white! rounded-xl! text-xs! py-2!"
                  />
                  <FormInput
                    control={form.control}
                    name="utilityAllowance"
                    label={<span className="text-xs text-[#9fb3cf]">Telephone / Tools</span>}
                    placeholder="0.00"
                    inputClassName="bg-[#0a101f]! border-white/10! text-white! rounded-xl! text-xs! py-2!"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: BANKING & DISBURSEMENT */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormSelect
                  control={form.control}
                  name="disbursementMethod"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Disbursement Method *</span>}
                  placeholder="Select Method"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                >
                  <SelectItem value="Direct Bank Deposit">Direct Bank Deposit (ACH / RTGS)</SelectItem>
                  <SelectItem value="Cheque">Corporate Cheque</SelectItem>
                  <SelectItem value="Cash">Cash Voucher</SelectItem>
                </FormSelect>
                <FormSelect
                  control={form.control}
                  name="bankName"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Financial Institution / Bank</span>}
                  placeholder="Select Bank"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                >
                  <SelectItem value="National Commercial Bank (NCB)">National Commercial Bank (NCB)</SelectItem>
                  <SelectItem value="Scotiabank Jamaica">Scotiabank Jamaica (BNS)</SelectItem>
                  <SelectItem value="JN Bank">JN Bank</SelectItem>
                  <SelectItem value="CIBC Caribbean">CIBC Caribbean</SelectItem>
                  <SelectItem value="Sagicor Bank">Sagicor Bank</SelectItem>
                </FormSelect>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormInput
                  control={form.control}
                  name="branchName"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Branch / Transit Code</span>}
                  placeholder="e.g. Portmore Mall (072)"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormInput
                  control={form.control}
                  name="accountNumber"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Bank Account Number</span>}
                  placeholder="e.g. 402918239"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormSelect
                  control={form.control}
                  name="accountType"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Account Type</span>}
                  placeholder="Select Type"
                  triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
                >
                  <SelectItem value="Savings">Savings Account</SelectItem>
                  <SelectItem value="Chequing">Chequing Account</SelectItem>
                </FormSelect>
              </div>

              <FormTextarea
                control={form.control}
                name="disbursementNotes"
                label={<span className="text-xs font-semibold text-[#9fb3cf]">Special Disbursement Instructions / Remarks</span>}
                placeholder="Include any bank branch specifics, notification emails, or standing orders..."
                inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! min-h-20!"
              />
            </div>
          )}

          {/* STEP 5: JAMAICAN STATUTORY & DECLARATIONS */}
          {currentStep === 5 && (
            <div className="space-y-4">
              {/* Statutory info box */}
              <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-2">
                <div className="flex items-center gap-2 text-purple-300 font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="size-4" />
                  <span>Jamaican Statutory Deductions Configuration</span>
                </div>
                <p className="text-xs text-[#9fb3cf] leading-relaxed">
                  Tax administration rules per Tax Administration Jamaica (TAJ): Standard annual income tax threshold is{" "}
                  <strong className="text-white">J$1,500,096.00/yr</strong> (J$125,008.00/mo). NIS is deducted at 3%, NHT at 2%, and Education Tax at 2.25%.
                </p>
              </div>

              <div className="space-y-3 bg-[#080d19] p-4 rounded-xl border border-white/5">
                <FormCheckbox
                  control={form.control}
                  name="claimIncomeTaxThreshold"
                  label={
                    <span className="text-xs text-slate-200">
                      <strong>Claim Standard PAYE Income Tax Threshold:</strong> Apply statutory tax-free relief of J$1,500,096 per annum to this employee.
                    </span>
                  }
                />

                <FormCheckbox
                  control={form.control}
                  name="nisExempt"
                  label={
                    <span className="text-xs text-slate-200">
                      <strong>Exempt from National Insurance Scheme (NIS):</strong> Employee is over age 65 or formally registered as NIS-exempt.
                    </span>
                  }
                />

                <FormCheckbox
                  control={form.control}
                  name="nhtExempt"
                  label={
                    <span className="text-xs text-slate-200">
                      <strong>Exempt from National Housing Trust (NHT):</strong> Authorized statutory exemption.
                    </span>
                  }
                />

                <FormCheckbox
                  control={form.control}
                  name="edTaxExempt"
                  label={
                    <span className="text-xs text-slate-200">
                      <strong>Exempt from Education Tax:</strong> Authorized statutory exemption.
                    </span>
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  control={form.control}
                  name="voluntaryPension"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Voluntary Pension Contribution (%)</span>}
                  placeholder="0"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
                <FormInput
                  control={form.control}
                  name="welfareContribution"
                  label={<span className="text-xs font-semibold text-[#9fb3cf]">Staff Welfare Fund Contribution (JMD $)</span>}
                  placeholder="500.00"
                  inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
                />
              </div>
            </div>
          )}

          {/* Footer Navigation Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-6">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="size-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-3">
              {currentStep < 5 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-purple-950/30"
                >
                  <span>Next: {stepLabels[currentStep].label}</span>
                  <ArrowRight className="size-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-md shadow-emerald-950/30"
                >
                  <Check className="size-4 stroke-[2.5]" />
                  <span>{editEmployee ? "Update Employee" : "Confirm & Add Employee"}</span>
                </button>
              )}
            </div>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default AddEmployeeModal;
