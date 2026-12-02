/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "../table";
import ReusablePagination from './ReusablePagination';
import { cn } from '@/lib/utils';

export interface Column<T> {
    /** Usually a string; a node lets a header break onto two lines. */
    header: React.ReactNode;
    accessorKey: keyof T;
    headerClassName?: string;
    cellClassName?: string;
    render?: (value: any, row: T, index: number) => React.ReactNode;
    fixed?: boolean;
    width?: string | number; // Support both "200px" and 200
}

export interface FooterCell {
    content: React.ReactNode;
    colSpan?: number;
    className?: string;
}

interface ReusableTableProps<T> {
    data: T[];
    columns: Column<T>[];
    caption?: string;
    footer?: FooterCell[];
    /** Classes for the <tfoot> and its row, e.g. a totals row colour. */
    footerClassName?: string;
    footerRowClassName?: string;
    pagination?: boolean;
    currentPage?: number;
    setCurrentPage?: (page: number) => void;
    limit?: number;
    total?: number;
    onRowClick?: (row: T) => void;
    scroll?: boolean;
    containerClassName?: string;
    tableClassName?: string;
    headerClassName?: string;
    headerRowClassName?: string;
    rowClassName?: string;
}

const ReusableTable = <T,>({
    data,
    columns,
    caption,
    footer,
    footerClassName,
    footerRowClassName,
    pagination = false,
    currentPage = 1,
    setCurrentPage = () => { },
    limit = 10,
    total = 0,
    onRowClick,
    scroll = true,
    containerClassName,
    tableClassName,
    headerClassName,
    headerRowClassName,
    rowClassName,
}: ReusableTableProps<T>) => {
    // Helper function to format width
    const formatWidth = (width: string | number | undefined) => {
        if (!width) return undefined;
        return typeof width === 'number' ? `${width}px` : width;
    };

    return (
        <div className={cn(pagination && 'pb-5', containerClassName)}>
            <div className={cn(
                'overflow-x-auto',
                scroll ? 'lg:overflow-x-auto' : 'lg:overflow-x-visible'
            )}>
                <Table className={cn(' rounded-2xl! w-full', { 'min-w-max': scroll }, tableClassName)}>
                    {caption && <TableCaption>{caption}</TableCaption>}

                    <TableHeader className={cn('rounded-2xl!', headerClassName || 'bg-transparent')}>
                        <TableRow className={cn("border-b border-white/10 bg-[#080d19]/80 hover:bg-[#080d19]/80", headerRowClassName)}>
                            {columns.map((column, index) => (
                                <TableHead
                                    key={index}
                                    className={cn("text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase px-4 py-4", column.headerClassName)}
                                    style={{
                                        width: formatWidth(column.width),
                                        minWidth: formatWidth(column.width) || (scroll ? '150px' : "auto"),
                                        maxWidth: formatWidth(column.width),
                                        position: column.fixed ? 'sticky' : 'static',
                                        left: column.fixed ? 0 : 'auto',
                                        zIndex: column.fixed ? 10 : undefined,
                                    }}
                                >
                                    {column.header}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="text-center text-[#9fb3cf]/60 py-8 text-sm"
                                >
                                    No data available
                                </TableCell>
                            </TableRow>
                        ) : (
                            data.map((row, rowIndex) => (
                                <TableRow
                                    key={rowIndex}
                                    onClick={() => onRowClick?.(row)}
                                    className={cn(onRowClick ? 'cursor-pointer' : '', "border-b border-white/5 hover:bg-white/[0.02] transition-colors", rowClassName)}
                                >
                                    {columns.map((column, colIndex) => (
                                        <TableCell
                                            key={colIndex}
                                            className={cn(
                                                "px-4 py-4 text-xs sm:text-sm",
                                                "max-w-125 md:max-w-none",
                                                column.cellClassName,
                                                {
                                                    'whitespace-nowrap': scroll,
                                                    'whitespace-normal wrap-break-word overflow-wrap-anywhere': !scroll
                                                }
                                            )}
                                            style={{
                                                width: formatWidth(column.width),
                                                minWidth: scroll ? formatWidth(column.width) : undefined,
                                                maxWidth: window.innerWidth >= 768 && !scroll ? formatWidth(column.width) : undefined,
                                                position: column.fixed ? 'sticky' : 'static',
                                                left: column.fixed ? 0 : 'auto',
                                                backgroundColor: column.fixed ? 'white' : undefined,
                                                zIndex: column.fixed ? 10 : undefined
                                            }}
                                        >
                                            {column.render
                                                ? column.render(row[column.accessorKey], row, rowIndex)
                                                : (row[column.accessorKey] as React.ReactNode)
                                            }
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        )}
                    </TableBody>

                    {footer && (
                        <TableFooter className={footerClassName}>
                            <TableRow className={footerRowClassName}>
                                {footer.map((cell, index) => (
                                    <TableCell
                                        key={index}
                                        colSpan={cell.colSpan || 1}
                                        className={cell.className}
                                    >
                                        {cell.content}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableFooter>
                    )}
                </Table>
            </div>

            {pagination && (
                <div className='w-full mt-16 ml-auto'>
                    <ReusablePagination
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        limit={limit}
                        total={total}
                    />
                </div>
            )}
        </div>
    );
}

export default ReusableTable;