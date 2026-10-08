import React from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../select";
import { cn } from "@/lib/utils";

export interface FilterOption {
    value: string;
    label: string;
}

interface ReuseFilterSelectProps {
    options: FilterOption[];
    value?: string;
    onChange: (value: string) => void;
    placeholder?: string;
    label?: string;
    className?: string;
    triggerClassName?: string;
    contentClassName?: string;
    disabled?: boolean;
    allowClear?: boolean;
    onClear?: () => void;
}

const ReuseFilterSelect: React.FC<ReuseFilterSelectProps> = ({
    options,
    value,
    onChange,
    placeholder = "Select filter",
    label,
    className = "",
    triggerClassName = "",
    contentClassName = "",
    disabled = false,
    allowClear = false,
    onClear,
}) => {
    const handleValueChange = (newValue: string) => {
        if (newValue === "__clear__" && allowClear && onClear) {
            onClear();
            return;
        }
        onChange(newValue);
    };

    return (
        <div className={cn("flex flex-col gap-1.5", className)}>
            {label && (
                <label className="text-xs font-medium text-[#6B6D75]">{label}</label>
            )}
            <Select
                value={value}
                onValueChange={handleValueChange}
                disabled={disabled}
            >
                <SelectTrigger
                    className={cn(
                        "h-9 sm:h-10 px-3.5 text-xs sm:text-sm bg-[#080d19] text-white border border-white/10 rounded-xl outline-none shadow-none ring-0 min-w-[140px] hover:bg-[#0c1322] cursor-pointer focus:border-[#2061ef] transition-colors",
                        triggerClassName
                    )}
                >
                    <SelectValue className="placeholder:text-[#9fb3cf]/50!" placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent className={cn("rounded-xl bg-[#10192c] border border-white/10 text-white shadow-xl", contentClassName)}>
                    {allowClear && value && (
                        <>
                            <SelectItem value="__clear__" className="text-xs italic text-[#9fb3cf]">
                                Clear selection
                            </SelectItem>
                            <div className="border-t border-white/10 my-1" />
                        </>
                    )}
                    {options.map((option) => (
                        <SelectItem key={option.value} value={option.value} className="text-xs sm:text-sm text-slate-200 focus:bg-white/10 focus:text-white cursor-pointer">
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
};

export default ReuseFilterSelect;