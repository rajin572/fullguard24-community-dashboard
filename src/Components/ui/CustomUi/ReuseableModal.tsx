import React from 'react';
import { Button } from "../button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "../dialog";

import { cn } from "@/lib/utils";

interface ReusableModalProps {
    trigger?: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    children: React.ReactNode;
    footer?: React.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    maxWidth?: string;
    showCloseButton?: boolean;
    closeButtonText?: string;
    className?: string;
    headerClassName?: string;
    titleClassName?: string;
    closeButtonClassName?: string;
    bodyClassName?: string;
    footerClassName?: string;
    /** Radix hook run when the modal opens; call `event.preventDefault()` to keep focus off the first field. */
    onOpenAutoFocus?: (event: Event) => void;
}

function ReusableModal({
    trigger,
    title,
    description,
    children,
    footer,
    open,
    onOpenChange,
    maxWidth = "sm:max-w-[625px]",
    showCloseButton = false,
    closeButtonText = "Cancel",
    className,
    headerClassName,
    titleClassName,
    closeButtonClassName,
    bodyClassName,
    footerClassName,
    onOpenAutoFocus,
}: ReusableModalProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}

            <DialogContent
                className={cn(maxWidth, "max-h-[88vh] flex flex-col overflow-hidden", className)}
                closeButtonClassName={closeButtonClassName}
                onOpenAutoFocus={onOpenAutoFocus}
            >
                <DialogHeader className={headerClassName}>
                    <DialogTitle className={cn('text-lg sm:text-xl lg:text-2xl font-bold', titleClassName)}>{title}</DialogTitle>
                    {description && <DialogDescription>{description}</DialogDescription>}
                </DialogHeader>

                <div className={cn("py-4 px-1 flex-1 overflow-y-auto min-h-0", bodyClassName)}>{children}</div>

                {(footer || showCloseButton) && (
                    <DialogFooter className={footerClassName}>
                        {showCloseButton && (
                            <DialogClose asChild>
                                <Button variant="outline">{closeButtonText}</Button>
                            </DialogClose>
                        )}
                        {footer}
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    );
}

export default ReusableModal;