import React from "react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "../sheet";
import { cn } from "@/lib/utils";

interface ReusableSheetProps {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    trigger?: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    children: React.ReactNode;
    footer?: React.ReactNode;
    side?: "right" | "left" | "top" | "bottom";
    width?: string;
    className?: string;
    headerClassName?: string;
    contentClassName?: string;
    footerClassName?: string;
    titleClassName?: string;
}

function ReusableSheet({
    open,
    onOpenChange,
    trigger,
    title,
    description,
    children,
    footer,
    side = "right",
    width = "sm:max-w-md",
    className,
    headerClassName,
    contentClassName,
    footerClassName,
    titleClassName,
}: ReusableSheetProps) {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}

            <SheetContent side={side} className={cn(width, "flex flex-col p-0", className)}>
                <SheetHeader className={cn("px-6 pt-6 pb-4 border-b border-border", headerClassName)}>
                    <SheetTitle className={cn("text-lg sm:text-xl lg:text-2xl font-bold", titleClassName)}>
                        {title}
                    </SheetTitle>
                    {description && (
                        <SheetDescription>{description}</SheetDescription>
                    )}
                </SheetHeader>

                <div className={cn("flex-1 overflow-y-auto px-6 py-5", contentClassName)}>
                    {children}
                </div>

                {footer && (
                    <SheetFooter className={cn("px-6 pb-6 pt-2 border-t border-border", footerClassName)}>
                        {footer}
                    </SheetFooter>
                )}
            </SheetContent>
        </Sheet>
    );
}

export default ReusableSheet;
