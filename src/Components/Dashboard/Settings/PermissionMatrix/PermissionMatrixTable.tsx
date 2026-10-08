import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IPermissionMatrixRow, PermissionCapability } from "@/types";
import SettingsTable from "../SettingsTable";
import PermissionCell from "./PermissionCell";

const CAPABILITY_COLUMNS: { header: string; key: PermissionCapability }[] = [
  { header: "View", key: "view" },
  { header: "Create", key: "create" },
  { header: "Edit", key: "edit" },
  { header: "Approve", key: "approve" },
  { header: "Publish", key: "publish" },
];

const COLUMNS: Column<IPermissionMatrixRow>[] = [
  {
    header: "Module / Capability",
    accessorKey: "module",
    width: "25%",
    render: (_, row) => (
      <span className="text-[11px] font-semibold text-white">{row.module}</span>
    ),
  },
  ...CAPABILITY_COLUMNS.map(
    ({ header, key }): Column<IPermissionMatrixRow> => ({
      header,
      accessorKey: key,
      width: "15%",
      headerClassName: "text-center",
      cellClassName: "text-center",
      render: (_, row) => <PermissionCell cell={row[key]} />,
    })
  ),
];

interface PermissionMatrixTableProps {
  rows: IPermissionMatrixRow[];
  isFetching: boolean;
}

const PermissionMatrixTable: React.FC<PermissionMatrixTableProps> = ({
  rows,
  isFetching,
}) => (
  <SettingsTable data={rows} columns={COLUMNS} isFetching={isFetching} limit={rows.length} />
);

export default PermissionMatrixTable;
