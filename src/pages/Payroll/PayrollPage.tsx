import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import PayrollHeader, { PayrollTabType } from "@/Components/Dashboard/Payroll/PayrollHeader";
import EmployeesView from "@/Components/Dashboard/Payroll/Employees/EmployeesView";
import PayrollRunsView from "@/Components/Dashboard/Payroll/Views/PayrollRunsView";
import TimesheetsView from "@/Components/Dashboard/Payroll/Views/TimesheetsView";
import LeaveManagementView from "@/Components/Dashboard/Payroll/Views/LeaveManagementView";
import PayslipsListView from "@/Components/Dashboard/Payroll/Views/PayslipsListView";
import StatutorySO01View from "@/Components/Dashboard/Payroll/Views/StatutorySO01View";
import HrDocumentsView from "@/Components/Dashboard/Payroll/Views/HrDocumentsView";
import AuditTrailView from "@/Components/Dashboard/Payroll/Views/AuditTrailView";

import AddEmployeeModal from "@/Components/Dashboard/Payroll/Modals/AddEmployeeModal";
import EmployeeProfileModal from "@/Components/Dashboard/Payroll/Modals/EmployeeProfileModal";
import PayslipDetailModal from "@/Components/Dashboard/Payroll/Modals/PayslipDetailModal";

import { DUMMY_EMPLOYEES, DUMMY_PAYROLL_TAB_COUNTS } from "@/Components/Dashboard/Payroll/payrollDummyData";
import { IPayrollEmployee, IPayslipItem } from "@/types";

// TODO: wire to useGetEmployeesQuery once the endpoint exists.
// import {
//   useGetEmployeesQuery,
//   useCreateEmployeeMutation,
//   useUpdateEmployeeMutation,
//   useDeleteEmployeeMutation,
// } from "@/redux/features/payroll/payrollApi";

interface PayrollPageProps {
  initialTab?: PayrollTabType;
}

const PayrollPage = ({ initialTab }: PayrollPageProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const getTabFromUrl = (): PayrollTabType => {
    if (initialTab) return initialTab;
    const path = location.pathname;
    if (path.includes("/payroll-runs") || path.includes("/payroll")) return "payroll-runs";
    if (path.includes("/timesheets")) return "timesheets";
    if (path.includes("/leave")) return "leave";
    if (path.includes("/payslips")) return "payslips";
    if (path.includes("/statutory")) return "statutory";
    if (path.includes("/documents")) return "documents";
    if (path.includes("/audit")) return "audit";
    return "employees";
  };

  const [activeTab, setActiveTab] = useState<PayrollTabType>(getTabFromUrl());

  useEffect(() => {
    setActiveTab(getTabFromUrl());
  }, [location.pathname, initialTab]);

  const handleTabChange = (tab: PayrollTabType) => {
    setActiveTab(tab);
    switch (tab) {
      case "employees":
        navigate("/admin/payroll-hr/employees");
        break;
      case "payroll-runs":
        navigate("/admin/payroll-hr/payroll");
        break;
      case "timesheets":
        navigate("/admin/payroll-hr/timesheets");
        break;
      case "leave":
        navigate("/admin/payroll-hr/leave");
        break;
      case "payslips":
        navigate("/admin/payroll-hr/payslips");
        break;
      case "statutory":
        navigate("/admin/payroll-hr/statutory");
        break;
      case "documents":
        navigate("/admin/payroll-hr/documents");
        break;
      case "audit":
        navigate("/admin/payroll-hr/audit");
        break;
    }
  };

  // Modals state
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<IPayrollEmployee | null>(null);

  const [selectedProfileEmployee, setSelectedProfileEmployee] = useState<IPayrollEmployee | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [selectedPayslip, setSelectedPayslip] = useState<IPayslipItem | null>(null);
  const [isPayslipOpen, setIsPayslipOpen] = useState(false);

  // TODO: wire to useGetEmployeesQuery once the endpoint exists.
  // const { data: employeesData } = useGetEmployeesQuery(
  //   { page: 1, limit: 20 },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const employees = employeesData?.data?.data ?? DUMMY_EMPLOYEES;
  const employees = DUMMY_EMPLOYEES;

  const handleOpenAddEmployee = () => {
    setEditingEmployee(null);
    setIsAddEmployeeOpen(true);
  };

  const handleEditEmployee = (emp: IPayrollEmployee) => {
    setEditingEmployee(emp);
    setIsAddEmployeeOpen(true);
  };

  const handleViewProfile = (emp: IPayrollEmployee) => {
    setSelectedProfileEmployee(emp);
    setIsProfileOpen(true);
  };

  const handleViewPayslip = (payslip: IPayslipItem) => {
    setSelectedPayslip(payslip);
    setIsPayslipOpen(true);
  };

  return (
    <PageWraper className="font-jakarta">
      <div className="space-y-[17px]">
        {/* Header with title, context pill, Add Employee action and the 8 module tabs */}
        <PayrollHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onAddEmployee={handleOpenAddEmployee}
          counts={DUMMY_PAYROLL_TAB_COUNTS}
        />

        {/* Tab 1: Staff & Employees */}
        {activeTab === "employees" && (
          <EmployeesView
            employees={employees}
            onViewProfile={handleViewProfile}
            onEditEmployee={handleEditEmployee}
          />
        )}

        {/* Tab 2: Payroll Runs */}
        {activeTab === "payroll-runs" && (
          <PayrollRunsView />
        )}

        {/* Tab 3: Timesheets */}
        {activeTab === "timesheets" && <TimesheetsView />}

        {/* Tab 4: Leave */}
        {activeTab === "leave" && <LeaveManagementView />}

        {/* Tab 5: Payslips */}
        {activeTab === "payslips" && (
          <PayslipsListView onViewPayslip={handleViewPayslip} />
        )}

        {/* Tab 6: Statutory & SO01 */}
        {activeTab === "statutory" && <StatutorySO01View />}

        {/* Tab 7: HR Documents */}
        {activeTab === "documents" && <HrDocumentsView />}

        {/* Tab 8: Audit Trail */}
        {activeTab === "audit" && <AuditTrailView />}

        {/* Modals */}
        <AddEmployeeModal
          open={isAddEmployeeOpen}
          onOpenChange={setIsAddEmployeeOpen}
          editEmployee={editingEmployee}
        />

        <EmployeeProfileModal
          open={isProfileOpen}
          onOpenChange={setIsProfileOpen}
          employee={selectedProfileEmployee}
          onViewPayslip={handleViewPayslip}
          onEditEmployee={handleEditEmployee}
        />

        <PayslipDetailModal
          open={isPayslipOpen}
          onOpenChange={setIsPayslipOpen}
          payslip={selectedPayslip}
        />
      </div>
    </PageWraper>
  );
};

export default PayrollPage;

