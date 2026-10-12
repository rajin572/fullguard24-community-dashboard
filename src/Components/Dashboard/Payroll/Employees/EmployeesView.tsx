import React, { useState } from "react";
import EmployeesFilters from "./EmployeesFilters";
import EmployeesTable from "./EmployeesTable";
import { IPayrollEmployee } from "@/types";

interface EmployeesViewProps {
  employees: IPayrollEmployee[];
  onViewProfile: (employee: IPayrollEmployee) => void;
  onEditEmployee: (employee: IPayrollEmployee) => void;
}

const EmployeesView: React.FC<EmployeesViewProps> = ({
  employees,
  onViewProfile,
  onEditEmployee,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("ALL");
  const [selectedType, setSelectedType] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [selectedPayType, setSelectedPayType] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter dummy data locally
  const filteredEmployees = employees.filter((emp) => {
    const fullName = emp.name || `${emp.firstName || ""} ${emp.lastName || ""}`.trim();
    const trn = emp.trn || emp.trnNumber || "";
    const nis = emp.nis || emp.nisNumber || "";
    const role = emp.position || emp.jobTitle || "";
    const email = emp.email || "";

    const matchesSearch =
      searchTerm.length === 0 ||
      fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      nis.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept =
      selectedDepartment === "ALL" ||
      emp.department.toLowerCase() === selectedDepartment.toLowerCase();

    const matchesType =
      selectedType === "ALL" ||
      emp.employmentType.toLowerCase().replace("-", " ") ===
        selectedType.toLowerCase().replace("-", " ");

    const matchesStatus =
      selectedStatus === "ALL" ||
      emp.status.toLowerCase() === selectedStatus.toLowerCase();

    const matchesPayType =
      selectedPayType === "ALL" ||
      (selectedPayType === "Hourly" && (emp.compensationType === "Hourly" || emp.payType === "Hourly")) ||
      (selectedPayType === "Monthly Salary" && (emp.compensationType === "Fixed Salary" || emp.payType === "Monthly")) ||
      (selectedPayType === "Bi-Weekly" && (emp.payFrequency === "Bi-Weekly" || emp.payType === "Bi-Weekly"));

    return matchesSearch && matchesDept && matchesType && matchesStatus && matchesPayType;
  });

  return (
    <div>
      <EmployeesFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedPayType={selectedPayType}
        onPayTypeChange={setSelectedPayType}
      />

      <EmployeesTable
        data={filteredEmployees}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={10}
        total={filteredEmployees.length}
        onViewProfile={onViewProfile}
        onEditEmployee={onEditEmployee}
      />
    </div>
  );
};

export default EmployeesView;

