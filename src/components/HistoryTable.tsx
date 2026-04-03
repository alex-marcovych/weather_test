'use client';

import { useMemo } from 'react';
import {
    type ColumnDef,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

import { useWeatherStore } from '@/store/WeatherStore';
import type { SearchHistoryItem } from '@/types/weather';

export function HistoryTable() {
    const searchHistory = useWeatherStore((state) => state.searchHistory);

    const columns = useMemo<ColumnDef<SearchHistoryItem>[]>(
        () => [
            {
                accessorKey: 'cityName',
                header: 'City',
                cell: ({ row }) => {
                    const item = row.original;

                    return (
                        <div>
                            <div className="font-medium">{item.cityName}</div>
                            <div className="text-xs text-muted-foreground">
                                {item.region ? `${item.region}, ` : ''}
                                {item.country}
                            </div>
                        </div>
                    );
                },
            },
            {
                accessorKey: 'temperatureC',
                header: 'Temp',
                cell: ({ row }) => <span>{row.original.temperatureC}°C</span>,
            },
            {
                accessorKey: 'conditionText',
                header: 'Condition',
            },
            {
                accessorKey: 'humidity',
                header: 'Humidity',
                cell: ({ row }) => <span>{row.original.humidity}%</span>,
            },
            {
                accessorKey: 'windKph',
                header: 'Wind',
                cell: ({ row }) => <span>{row.original.windKph} kph</span>,
            },
        ],
        [],
    );

    const table = useReactTable<SearchHistoryItem>({
        data: searchHistory,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <div className="rounded-lg border bg-card">
            <div className="border-b px-4 py-3">
                <h2 className="text-lg font-semibold">Search history</h2>
                <p className="text-sm text-muted-foreground">
                    Recently searched cities and their short weather summary.
                </p>
            </div>

            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <TableHead key={header.id}>
                                    {header.isPlaceholder
                                        ? null
                                        : flexRender(
                                            header.column.columnDef.header,
                                            header.getContext(),
                                        )}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>

                <TableBody>
                    {table.getRowModel().rows.length > 0 ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow key={row.id}>
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id}>
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell
                                colSpan={columns.length}
                                className="h-24 text-center text-muted-foreground"
                            >
                                No search history yet.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
