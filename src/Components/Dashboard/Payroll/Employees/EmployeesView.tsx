import React, { useMemo, useState } from "react";
import EmployeesFilters from "./EmployeesFilters";
import EmployeesTable from "./EmployeesTable";
import { IPayrollEmployee } from "@/types";

interface EmployeesViewProps {
  employees: IPayrollEmployee[];
  onViewProfile: (employee: IPayrollEmployee) => void;
  onEditEmployee: (employee: IPayrollEmployee) => void;
}

const PAGE_SIZE = 10;

const EmployeesView: React.FC<EmployeesViewProps> = ({ employees, onViewProfile, onEditEmployee }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("ALL");
  const [selectedType, setSelectedType] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [selectedPayType, setSelectedPayType] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  // TODO: once useGetEmployeesQuery is live, send these filters to the API instead of filtering here.
  // const { data } = useGetEmployeesQuery(
  //   {
  //     page: currentPage,
  //     limit: PAGE_SIZE,
  //     searchTerm,
  //     department: selectedDepartment === "ALL" ? undefined : selectedDepartment,
  //     employmentType: selectedType === "ALL" ? undefined : selectedType,
  //     status: selectedStatus === "ALL" ? undefined : selectedStatus,
  //     payType: selectedPayType === "ALL" ? undefined : selectedPayType,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const rows = data?.data?.data ?? [];
  // const total = data?.data?.meta?.total ?? 0;

  const filteredEmployees = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return employees.filter((emp) => {
      const haystack = [emp.name, emp.employeeId, emp.position, emp.jobTitle, emp.email]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return (
        (term.length === 0 || haystack.includes(term)) &&
        (selectedDepartment === "ALL" || emp.department === selectedDepartment) &&
        (selectedType === "ALL" || emp.employmentType?.toUpperCase() === selectedType) &&
        (selectedStatus === "ALL" || emp.status?.toUpperCase() === selectedStatus) &&
        (selectedPayType === "ALL" || (emp.payType || emp.payFrequency) === selectedPayType)
      );
    });
  }, [employees, searchTerm, selectedDepartment, selectedType, selectedStatus, selectedPayType]);

  const pageRows = filteredEmployees.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const withPageReset = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-[17px]">
      <EmployeesFilters
        onSearchChange={setSearchTerm}
        onPageReset={setCurrentPage}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={withPageReset(setSelectedDepartment)}
        selectedType={selectedType}
        onTypeChange={withPageReset(setSelectedType)}
        selectedStatus={selectedStatus}
        onStatusChange={withPageReset(setSelectedStatus)}
        selectedPayType={selectedPayType}
        onPayTypeChange={withPageReset(setSelectedPayType)}
      />

      <EmployeesTable
        data={pageRows}
        total={filteredEmployees.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={PAGE_SIZE}
        onViewProfile={onViewProfile}
        onEditEmployee={onEditEmployee}
      />
    </div>
  );
};

export default EmployeesView;
