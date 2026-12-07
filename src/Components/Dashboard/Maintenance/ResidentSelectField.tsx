import type { Control, FieldPath, FieldValues } from "react-hook-form";
import FormSearchSelect, {
  ISearchSelectOption,
  UseSearchSelectOptions,
} from "@/Components/ui/CustomUi/ReuseForm/FormSearchSelect";
import { useGetResidentsQuery } from "@/redux/features/resident/residentApi";
import useUserData from "@/hooks/useUserData";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";

// GET /v1/resident?page=&per_page=&search=
const useResidentOptions: UseSearchSelectOptions = ({ search, page, enabled }) => {
  const communityId = useUserData()?.communityId ?? null;
  const { data, isFetching, isError } = useGetResidentsQuery(
    { page, per_page: MAX_PAGE_LIMIT, community_id: communityId ?? 0, search: search || undefined },
    { skip: !enabled || communityId == null }
  );

  return {
    options: (data?.data?.data ?? []).map((resident) => ({
      value: String(resident.id),
      label: resident.name,
      description: `Lot ${resident.lot_number}${resident.street ? ` • ${resident.street}` : ""}`,
      meta: { name: resident.name, lotNumber: resident.lot_number ?? "" },
    })),
    lastPage: data?.data?.last_page ?? 1,
    isFetching,
    isError,
    blockedMessage: communityId == null ? "No community linked to this account." : undefined,
  };
};

interface ResidentSelectFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label?: React.ReactNode;
  placeholder?: string;
  triggerClassName?: string;
  /** option.meta has `name` and `lotNumber`. */
  onSelectOption?: (option: ISearchSelectOption) => void;
}

const ResidentSelectField = <T extends FieldValues>({
  placeholder = "Select resident",
  ...props
}: ResidentSelectFieldProps<T>) => (
  <FormSearchSelect
    {...props}
    useOptions={useResidentOptions}
    placeholder={placeholder}
    searchPlaceholder="Search by name, email or lot..."
    itemsLabel="residents"
  />
);

export default ResidentSelectField;
