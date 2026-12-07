import type { Control, FieldPath, FieldValues } from "react-hook-form";
import FormSearchSelect, {
  UseSearchSelectOptions,
} from "@/Components/ui/CustomUi/ReuseForm/FormSearchSelect";
import { useGetVendorsQuery } from "@/redux/features/maintenance/maintenanceApi";
import useUserData from "@/hooks/useUserData";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";

// GET /v1/vendors?status=active&page=&per_page=&search=  (only active vendors can take work)
const useActiveVendorOptions: UseSearchSelectOptions = ({ search, page, enabled }) => {
  const communityId = useUserData()?.communityId ?? null;
  const { data, isFetching, isError } = useGetVendorsQuery(
    { page, per_page: MAX_PAGE_LIMIT, status: "active", search: search || undefined },
    { skip: !enabled || communityId == null }
  );

  return {
    options: (data?.data?.data ?? []).map((vendor) => ({
      value: String(vendor.id),
      label: vendor.company_name,
      description: `${vendor.service_category} • ${vendor.contact_person}`,
    })),
    lastPage: data?.data?.last_page ?? 1,
    isFetching,
    isError,
    blockedMessage: communityId == null ? "No community linked to this account." : undefined,
  };
};

interface VendorSelectFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label?: React.ReactNode;
  placeholder?: string;
  triggerClassName?: string;
}

const VendorSelectField = <T extends FieldValues>({
  placeholder = "Select vendor",
  ...props
}: VendorSelectFieldProps<T>) => (
  <FormSearchSelect
    {...props}
    useOptions={useActiveVendorOptions}
    placeholder={placeholder}
    searchPlaceholder="Search vendors..."
    itemsLabel="vendors"
  />
);

export default VendorSelectField;
