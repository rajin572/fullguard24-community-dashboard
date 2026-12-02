import { DUMMY_EMPLOYEES } from "../payrollDummyData";

export interface PayrollEmployeeOption {
  /** Employee number sent to the API, e.g. "PPV2-EMP-001". */
  value: string;
  /** "Marsha Campbell (PPV2-EMP-001) • Community General Manager" */
  label: string;
}

/**
 * Employee picker options shared by the Payroll & HR forms.
 * TODO: build these from useGetEmployeesQuery once the employees endpoint is live:
 *   const { data } = useGetEmployeesQuery({ limit: 200 });
 *   const options = (data?.data?.data ?? []).map(toEmployeeOption);
 */
export const toEmployeeOption = (employee: { employeeId: string; name: string; position?: string }): PayrollEmployeeOption => ({
  value: employee.employeeId,
  label: `${employee.name} (${employee.employeeId})${employee.position ? ` • ${employee.position}` : ""}`,
});

export const PAYROLL_EMPLOYEE_OPTIONS: PayrollEmployeeOption[] = DUMMY_EMPLOYEES.map(toEmployeeOption);
