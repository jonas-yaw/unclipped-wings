import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import Badge from '@/components/ui/badge';
import Button from '@/components/ui/button';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import DataTable from '@/components/ui/data-table';
import PageTitle from '@/components/ui/page-title';
import SearchInput from '@/components/ui/search-input';
import AdminLayout from '@/layouts/admin-layout';
import { formatDate } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Paginated } from '@/types/admin';

type Row = {
    id: number;
    name: string;
    contact: string;
    excerpt: string;
    read: boolean;
    created_at: string;
};

type Filter = 'all' | 'unread';

type Props = {
    messages: Paginated<Row>;
    filters: { search: string; filter: Filter };
};

const checkboxClass = 'size-[18px] cursor-pointer accent-green';

export default function MessagesIndex({ messages, filters }: Props) {
    const [selected, setSelected] = useState<number[]>([]);
    const [confirming, setConfirming] = useState(false);
    const [processing, setProcessing] = useState(false);

    const pageIds = messages.data.map((row) => row.id);
    const visibleSelected = selected.filter((id) => pageIds.includes(id));
    const allSelected =
        pageIds.length > 0 && visibleSelected.length === pageIds.length;

    const toggle = (id: number) =>
        setSelected((current) =>
            current.includes(id)
                ? current.filter((value) => value !== id)
                : [...current, id],
        );

    const bulkDelete = () =>
        router.delete('/admin/messages', {
            data: { ids: visibleSelected },
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onSuccess: () => setSelected([]),
            onFinish: () => {
                setProcessing(false);
                setConfirming(false);
            },
        });

    const filterHref = (filter: Filter) => {
        const query = new URLSearchParams();

        if (filter === 'unread') {
            query.set('filter', 'unread');
        }

        if (filters.search) {
            query.set('search', filters.search);
        }

        const qs = query.toString();

        return `/admin/messages${qs ? `?${qs}` : ''}`;
    };

    const count = visibleSelected.length;

    return (
        <AdminLayout title="Messages">
            <PageTitle title="Messages" />

            <div className="mb-5 flex flex-wrap items-center gap-3">
                <nav
                    aria-label="Filter messages"
                    className="flex rounded-full border border-field-border bg-white p-1"
                >
                    {(['all', 'unread'] as const).map((filter) => (
                        <Link
                            key={filter}
                            href={filterHref(filter)}
                            preserveScroll
                            aria-current={
                                filters.filter === filter ? 'page' : undefined
                            }
                            className={cn(
                                'inline-flex min-h-9 items-center rounded-full px-4 text-sm font-medium',
                                filters.filter === filter
                                    ? 'bg-teal text-white'
                                    : 'text-teal hover:bg-sage-light',
                            )}
                        >
                            {filter === 'all' ? 'All' : 'Unread'}
                        </Link>
                    ))}
                </nav>
                <SearchInput
                    value={filters.search}
                    label="Search by name or contact"
                    url="/admin/messages"
                    params={
                        filters.filter === 'unread'
                            ? { filter: 'unread' }
                            : undefined
                    }
                />
                {count > 0 && (
                    <Button
                        variant="danger"
                        onClick={() => setConfirming(true)}
                        className="ml-auto"
                    >
                        Delete selected ({count})
                    </Button>
                )}
            </div>

            <DataTable
                rows={messages.data}
                rowKey={(row) => row.id}
                links={messages.links}
                empty={
                    filters.search
                        ? 'No messages match your search.'
                        : filters.filter === 'unread'
                          ? 'No unread messages.'
                          : 'No messages yet.'
                }
                rowClassName={(row) =>
                    row.read ? undefined : 'bg-sage-light/40 font-semibold'
                }
                columns={[
                    {
                        key: 'select',
                        header: (
                            <label className="-m-3 flex size-11 cursor-pointer items-center justify-center">
                                <input
                                    type="checkbox"
                                    className={checkboxClass}
                                    checked={allSelected}
                                    disabled={pageIds.length === 0}
                                    onChange={() =>
                                        setSelected(allSelected ? [] : pageIds)
                                    }
                                />
                                <span className="sr-only">
                                    Select all on this page
                                </span>
                            </label>
                        ),
                        className: 'w-12',
                        cell: (row) => (
                            <label className="-m-3 flex size-11 cursor-pointer items-center justify-center">
                                <input
                                    type="checkbox"
                                    className={checkboxClass}
                                    checked={visibleSelected.includes(row.id)}
                                    onChange={() => toggle(row.id)}
                                />
                                <span className="sr-only">
                                    Select message from {row.name}
                                </span>
                            </label>
                        ),
                    },
                    {
                        key: 'name',
                        header: 'From',
                        className: 'min-w-[180px]',
                        cell: (row) => (
                            <Link
                                href={`/admin/messages/${row.id}`}
                                className="text-teal hover:text-green"
                            >
                                {row.name}
                                {!row.read && (
                                    <Badge tone="green" className="ml-2">
                                        New
                                    </Badge>
                                )}
                            </Link>
                        ),
                    },
                    {
                        key: 'contact',
                        header: 'Contact',
                        className: 'whitespace-nowrap',
                        cell: (row) => row.contact,
                    },
                    {
                        key: 'message',
                        header: 'Message',
                        className: 'min-w-[240px] font-normal text-teal-muted',
                        cell: (row) => row.excerpt,
                    },
                    {
                        key: 'received',
                        header: 'Received',
                        className:
                            'whitespace-nowrap font-normal text-teal-muted',
                        cell: (row) => formatDate(row.created_at),
                    },
                ]}
            />

            <ConfirmDialog
                open={confirming}
                title={
                    count === 1
                        ? 'Delete this message?'
                        : `Delete ${count} messages?`
                }
                description="This cannot be undone."
                confirmLabel="Delete"
                processing={processing}
                onConfirm={bulkDelete}
                onClose={() => setConfirming(false)}
            />
        </AdminLayout>
    );
}
