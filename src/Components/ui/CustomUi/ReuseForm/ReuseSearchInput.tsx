import React, { ChangeEvent, useCallback, useRef } from "react";
import { Search } from "lucide-react";
import { Input } from "../../input";
import { cn } from "@/lib/utils";

interface ReuseSearchInputProps {
    placeholder?: string;
    setSearch: (value: string) => void;
    setPage?: (page: number) => void;
    debounceDelay?: number;
    className?: string;
    inputClassName?: string;
    showIcon?: boolean;
    iconClassName?: string;
}

const ReuseSearchInput: React.FC<ReuseSearchInputProps> = ({
    placeholder = "Search...",
    setSearch,
    setPage,
    debounceDelay = 500,
    className = "",
    inputClassName = "",
    showIcon = true,
    iconClassName,
}) => {
    const debounceTimerRef = useRef<any | null>(null);

    const debouncedSearch = useCallback(
        (value: string) => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
            debounceTimerRef.current = setTimeout(() => {
                setSearch(value);
            }, debounceDelay);
        },
        [setSearch, debounceDelay]
    );

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        setPage?.(1);
        debouncedSearch(e.target.value);
    };

    return (
        <div className={cn(`relative`, className)}>
            {showIcon && (
                <Search className={cn("absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9fb3cf]/70 size-4 pointer-events-none", iconClassName)} />
            )}
            <Input
                type="text"
                placeholder={placeholder}
                onChange={handleSearch}
                className={cn(
                    `${showIcon ? 'pl-10' : 'px-4'} h-9 sm:h-10 border border-white/10 bg-[#080d19] text-white placeholder:text-[#9fb3cf]/50 rounded-xl text-xs sm:text-sm focus-visible:ring-1 focus-visible:ring-[#2061ef] focus-visible:border-[#2061ef] transition-colors outline-none shadow-none`,
                    inputClassName
                )}
            />
        </div>
    );
};

export default ReuseSearchInput;