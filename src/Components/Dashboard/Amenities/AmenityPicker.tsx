import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import FormSearchSelect, { UseSearchSelectOptions } from "@/Components/ui/CustomUi/ReuseForm/FormSearchSelect";
import { useGetAmenitiesQuery } from "@/redux/features/amenity/amenityApi";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";

export interface IPickedAmenity {
  id: number;
  name: string;
}

// GET /v1/amenities?page=&per_page=&search=
const useAmenityOptions: UseSearchSelectOptions = ({ search, page, enabled }) => {
  const { data, isFetching, isError } = useGetAmenitiesQuery(
    { page, per_page: MAX_PAGE_LIMIT, search: search || undefined },
    { skip: !enabled }
  );
  return {
    options: (data?.data?.data ?? []).map((amenity) => ({
      value: String(amenity.id),
      label: amenity.amenity_name,
      description: `${amenity.category} • ${amenity.location}`,
    })),
    lastPage: data?.data?.last_page ?? 1,
    isFetching,
    isError,
  };
};

interface AmenityPickerProps {
  value: IPickedAmenity | null;
  onChange: (amenity: IPickedAmenity) => void;
  placeholder?: string;
}

/** Searchable, paged amenity filter (the API returns 10 amenities per page). */
const AmenityPicker: React.FC<AmenityPickerProps> = ({ value, onChange, placeholder = "Select an amenity" }) => {
  const form = useForm<{ amenityId: string }>({ defaultValues: { amenityId: value ? String(value.id) : "" } });

  useEffect(() => {
    form.setValue("amenityId", value ? String(value.id) : "");
  }, [value, form]);

  return (
    <FormSearchSelect
      control={form.control}
      name="amenityId"
      useOptions={useAmenityOptions}
      placeholder={placeholder}
      searchPlaceholder="Search amenities..."
      itemsLabel="amenities"
      valueLabel={value?.name}
      onSelectOption={(option) => onChange({ id: Number(option.value), name: option.label })}
      triggerClassName="h-10 rounded-xl bg-[#0f172a] border-white/10 text-white text-xs sm:text-sm"
    />
  );
};

export default AmenityPicker;
