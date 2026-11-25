import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { PaginatorLink } from '@/types/admin';
import Card from './card';

export type Column<T> = {
    key: string;
    header: ReactNode;
    cell: (row: T) => ReactNode;
    className?: string;
};

type Props<T> = {
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T) => string | number;
    empty: string;
    links?: PaginatorLink[];
    rowClassName?: (row: T) => string | undefined;
};

function cleanLabel(label: string) {
    return label
        .replace('&laquo;', '←')
        .replace('&raquo;', '→')
        .replace(/ ?Previous/, '')
        .replace(/Next ?/, '')
        .trim();
}

export default function DataTable<T>({
    columns,
    rows,
    rowKey,
    empty,
    links,
    rowClassName,
}: Props<T>) {
    const showPagination = links && links.length > 3;

    return (
        <Card className="overflow-hidden">
            <div className="relative overflow-x-auto">
                <table className="w-full border-collapse text-left text-[15px]">
                    <thead>
                        <tr className="border-b border-sand/70 bg-ivory/60">
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    scope="col"
                                    className={cn(
                                        'px-5 py-3 text-[13px] font-semibold whitespace-nowrap text-teal-muted',
                                        column.className,
                                    )}
                                >
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="px-5 py-14 text-center text-teal-muted"
                                >
                                    {empty}
                                </td>
                            </tr>
                        ) : (
                            rows.map((row) => (
                                <tr
                                    key={rowKey(row)}
                                    className={cn(
                                        'border-b border-sand/50 last:border-0',
                                        rowClassName?.(row),
                                    )}
                                >
                                    {columns.map((column) => (
                                        <td
                                            key={column.key}
                                            className={cn(
                                                'px-5 py-3 align-middle',
                                                column.className,
                                            )}
                                        >
                                            {column.cell(row)}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {showPagination && (
                <nav
                    aria-label="Pagination"
                    className="flex flex-wrap justify-center gap-1 border-t border-sand/70 px-5 py-3"
                >
                    {links.map((link, i) =>
                        link.url ? (
                            <Link
                                key={i}
                                href={link.url}
                                preserveScroll
                                aria-current={link.active ? 'page' : undefined}
                                className={cn(
                                    'flex min-h-9 min-w-9 items-center justify-center rounded-full px-3 text-sm',
                                    link.active
                                        ? 'bg-teal text-white'
                                        : 'text-teal hover:bg-sage-light',
                                )}
                            >
                                {cleanLabel(link.label)}
                            </Link>
                        ) : (
                            <span
                                key={i}
                                aria-hidden="true"
                                className="flex min-h-9 min-w-9 items-center justify-center px-3 text-sm text-teal-muted/60"
                            >
                                {cleanLabel(link.label)}
                            </span>
                        ),
                    )}
                </nav>
            )}
        </Card>
    );
}
