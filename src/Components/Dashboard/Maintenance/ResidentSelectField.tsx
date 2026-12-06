import { useState } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { Check, ChevronDown, Search } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/Components/ui/popover";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { cn } from "@/lib/utils";
import { useGetResidentsQuery } from "@/redux/features/resident/residentApi";
import useUserData from "@/hooks/useUserData";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";

interface ResidentSelectFieldProps<T extends FieldValues> {
  control: Control<T>;
  /** Holds the selected resident id as a string. */
  name: FieldPath<T>;
  label?: React.ReactNode;
  placeholder?: string;
  triggerClassName?: string;
}

/**
 * Resident picker backed by GET /v1/resident. The API returns at most 10 rows,
 * so the list is searchable instead of loading everyone.
 */
const ResidentSelectField = <T extends FieldValues>({
  control,
  name,
  label,
  placeholder = "Select resident",
  triggerClassName,
}: ResidentSelectFieldProps<T>) => {
  const communityId = useUserData()?.communityId ?? null;
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  // Name of the picked resident, kept so it still shows when a search hides the row.
  const [selectedLabel, setSelectedLabel] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim());

  const { data, isFetching, isError } = useGetResidentsQuery(
    { page: 1, per_page: MAX_PAGE_LIMIT, community_id: communityId ?? 0, search: debouncedSearch || undefined },
    { skip: !open || communityId == null }
  );
  const residents = data?.data?.data ?? [];

  const renderOptions = (value: string, onChange: (value: string) => void) => {
    if (communityId == null) return <p className="px-3 py-2 text-xs text-[#9fb3cf]">No community linked to this account.</p>;
    if (isError) return <p className="px-3 py-2 text-xs text-red-300">Couldn't load residents.</p>;
    if (isFetching && residents.length === 0) return <p className="px-3 py-2 text-xs text-[#9fb3cf]">Loading residents...</p>;
    if (residents.length === 0) return <p className="px-3 py-2 text-xs text-[#9fb3cf]">No residents found.</p>;

    return residents.map((resident) => {
      const id = String(resident.id);
      const selected = id === value;
      return (
        <button
          key={resident.id}
          type="button"
          onClick={() => {
            onChange(id);
            setSelectedLabel(resident.name);
            setOpen(false);
          }}
          className={cn(
            "w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs sm:text-sm cursor-pointer transition-colors",
            selected ? "bg-[#a855f7]/15 text-white" : "text-[#cbd5e1] hover:bg-white/5 hover:text-white"
          )}
        >
          <span className="min-w-0">
            <span className="block truncate font-medium">{resident.name}</span>
            <span className="block truncate text-[11px] text-[#9fb3cf]">
              Lot {resident.lot_number}
              {resident.street ? ` • ${resident.street}` : ""}
            </span>
          </span>
          {selected && <Check className="size-4 shrink-0 text-[#a855f7]" />}
        </button>
      );
    });
  };

  return (
    <FormBase control={control} name={name} label={label}>
      {({ value, onChange, onBlur, id, ...field }) => (
        <Popover
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            if (!next) {
              setSearch("");
              onBlur();
            }
          }}
        >
          <PopoverTrigger asChild>
            <button
              id={id}
              type="button"
              aria-invalid={field["aria-invalid"]}
              className={cn(
                "w-full flex items-center justify-between gap-2 border px-3 text-left cursor-pointer outline-none aria-invalid:border-destructive!",
                triggerClassName
              )}
            >
              <span className={cn("truncate", !value && "text-[#9fb3cf]/60")}>
                {value ? selectedLabel || `Resident #${value}` : placeholder}
              </span>
              <ChevronDown className="size-4 shrink-0 opacity-70" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="w-(--radix-popover-trigger-width) p-2 bg-[#0c1322] border-white/10 text-white rounded-xl"
          >
            <div className="relative mb-2">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#9fb3cf]/70" />
              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email or lot..."
                className="w-full bg-[#080d19] border border-white/10 rounded-lg pl-8 pr-3 py-2 text-xs text-white placeholder:text-[#9fb3cf]/50 focus:outline-none focus:border-[#a855f7]"
              />
            </div>
            <div className={cn("max-h-60 overflow-y-auto space-y-0.5", isFetching && residents.length > 0 && "opacity-60")}>
              {renderOptions(String(value ?? ""), onChange)}
            </div>
          </PopoverContent>
        </Popover>
      )}
    </FormBase>
  );
};

export default ResidentSelectField;
