import { useState } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/Components/ui/popover";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { cn } from "@/lib/utils";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import useWheelScroll from "@/hooks/useWheelScroll";

export interface ISearchSelectOption {
  value: string;
  label: string;
  description?: string;
  /** Extra values for onSelectOption, e.g. to fill other fields. */
  meta?: Record<string, string>;
}

export interface ISearchSelectOptionsResult {
  options: ISearchSelectOption[];
  lastPage: number;
  isFetching: boolean;
  isError: boolean;
  /** Shown instead of the list, e.g. when the account has no community. */
  blockedMessage?: string;
}

/** A query hook (must be a stable, module-level function). */
export type UseSearchSelectOptions = (args: {
  search: string;
  page: number;
  enabled: boolean;
}) => ISearchSelectOptionsResult;

interface FormSearchSelectProps<T extends FieldValues> {
  control: Control<T>;
  /** Holds the selected id as a string. */
  name: FieldPath<T>;
  useOptions: UseSearchSelectOptions;
  label?: React.ReactNode;
  placeholder?: string;
  searchPlaceholder?: string;
  /** e.g. "residents" → "Loading residents...", "No residents found." */
  itemsLabel: string;
  triggerClassName?: string;
  /** Called with the picked option (after the field value is set). */
  onSelectOption?: (option: ISearchSelectOption) => void;
  /** Label for a value set from outside the picker, e.g. a preselected record. */
  valueLabel?: string;
}

/**
 * Picker for API lists that return one page at a time: searchable, with page
 * controls, and loads only while open.
 */
const FormSearchSelect = <T extends FieldValues>({
  control,
  name,
  useOptions,
  label,
  placeholder = "Select",
  searchPlaceholder = "Search...",
  itemsLabel,
  triggerClassName,
  onSelectOption,
  valueLabel,
}: FormSearchSelectProps<T>) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  // The picked option, kept so its label still shows when another page or search hides it.
  const [picked, setPicked] = useState<{ value: string; label: string } | null>(null);
  const debouncedSearch = useDebouncedValue(search.trim());
  const listRef = useWheelScroll();

  const { options, lastPage, isFetching, isError, blockedMessage } = useOptions({
    search: debouncedSearch,
    page,
    enabled: open,
  });

  const renderOptions = (value: string, onChange: (value: string) => void) => {
    if (blockedMessage) return <p className="px-3 py-2 text-xs text-[#9fb3cf]">{blockedMessage}</p>;
    if (isError) return <p className="px-3 py-2 text-xs text-red-300">Couldn't load {itemsLabel}.</p>;
    if (isFetching && options.length === 0) {
      return <p className="px-3 py-2 text-xs text-[#9fb3cf]">Loading {itemsLabel}...</p>;
    }
    if (options.length === 0) return <p className="px-3 py-2 text-xs text-[#9fb3cf]">No {itemsLabel} found.</p>;

    return options.map((option) => {
      const selected = option.value === value;
      return (
        <button
          key={option.value}
          type="button"
          onClick={() => {
            onChange(option.value);
            setPicked({ value: option.value, label: option.label });
            setOpen(false);
            onSelectOption?.(option);
          }}
          className={cn(
            "w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs sm:text-sm cursor-pointer transition-colors",
            selected ? "bg-[#a855f7]/15 text-white" : "text-[#cbd5e1] hover:bg-white/5 hover:text-white"
          )}
        >
          <span className="min-w-0">
            <span className="block truncate font-medium">{option.label}</span>
            {option.description && (
              <span className="block truncate text-[11px] text-[#9fb3cf]">{option.description}</span>
            )}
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
              setPage(1);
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
                {value
                  ? (picked?.value === String(value) ? picked.label : valueLabel) || `#${value}`
                  : placeholder}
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
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={searchPlaceholder}
                className="w-full bg-[#080d19] border border-white/10 rounded-lg pl-8 pr-3 py-2 text-xs text-white placeholder:text-[#9fb3cf]/50 focus:outline-none focus:border-[#a855f7]"
              />
            </div>
            {/* Portaled outside the modal: useWheelScroll / stopPropagation get past the modal's scroll lock. */}
            <div
              ref={listRef}
              onTouchMove={(e) => e.stopPropagation()}
              className={cn(
                "max-h-60 overflow-y-auto overscroll-contain space-y-0.5",
                isFetching && options.length > 0 && "opacity-60"
              )}
            >
              {renderOptions(String(value ?? ""), onChange)}
            </div>
            {lastPage > 1 && (
              <div className="mt-2 flex items-center justify-between border-t border-white/5 pt-2 text-[11px] text-[#9fb3cf]">
                <span>
                  Page {page} of {lastPage}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous page"
                    disabled={page <= 1 || isFetching}
                    onClick={() => setPage((current) => current - 1)}
                    className="rounded-md p-1 hover:bg-white/5 hover:text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next page"
                    disabled={page >= lastPage || isFetching}
                    onClick={() => setPage((current) => current + 1)}
                    className="rounded-md p-1 hover:bg-white/5 hover:text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
            )}
          </PopoverContent>
        </Popover>
      )}
    </FormBase>
  );
};

export default FormSearchSelect;
