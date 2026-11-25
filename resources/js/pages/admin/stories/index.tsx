import { Link } from '@inertiajs/react';
import MoveButtons from '@/components/admin/move-buttons';
import RowActions from '@/components/admin/row-actions';
import type { Status } from '@/components/admin/status-badge';
import StatusBadge from '@/components/admin/status-badge';
import Button from '@/components/ui/button';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import DataTable from '@/components/ui/data-table';
import PageTitle from '@/components/ui/page-title';
import SearchInput from '@/components/ui/search-input';
import { useDelete } from '@/hooks/use-delete';
import AdminLayout from '@/layouts/admin-layout';
import { formatDate } from '@/lib/format';
import type { Paginated } from '@/types/admin';

type Row = {
    id: number;
    title: string;
    slug: string;
    status: Status;
    published_at: string | null;
    is_first: boolean;
    is_last: boolean;
};

type Props = {
    stories: Paginated<Row>;
    filters: { search: string };
};

export default function StoriesIndex({ stories, filters }: Props) {
    const deleting = useDelete<Row>((row) => `/admin/stories/${row.id}`);

    return (
        <AdminLayout title="Stories">
            <PageTitle
                title="Stories"
                actions={
                    <Button href="/admin/stories/create">New story</Button>
                }
            />

            <div className="mb-5">
                <SearchInput
                    value={filters.search}
                    label="Search stories"
                    url="/admin/stories"
                />
            </div>

            <DataTable
                rows={stories.data}
                rowKey={(row) => row.id}
                links={stories.links}
                empty={
                    filters.search
                        ? 'No stories match your search.'
                        : 'No stories yet.'
                }
                columns={[
                    {
                        key: 'title',
                        header: 'Title',
                        className: 'min-w-[220px]',
                        cell: (row) => (
                            <Link
                                href={`/admin/stories/${row.id}/edit`}
                                className="font-medium text-teal hover:text-green"
                            >
                                {row.title}
                            </Link>
                        ),
                    },
                    {
                        key: 'status',
                        header: 'Status',
                        cell: (row) => <StatusBadge status={row.status} />,
                    },
                    {
                        key: 'published',
                        header: 'Published',
                        className: 'whitespace-nowrap text-teal-muted',
                        cell: (row) => formatDate(row.published_at),
                    },
                    {
                        key: 'order',
                        header: 'Order',
                        cell: (row) => (
                            <MoveButtons
                                url={`/admin/stories/${row.id}/move`}
                                label={row.title}
                                isFirst={row.is_first}
                                isLast={row.is_last}
                            />
                        ),
                    },
                    {
                        key: 'actions',
                        header: 'Actions',
                        className: 'text-right',
                        cell: (row) => (
                            <RowActions
                                label={row.title}
                                editUrl={`/admin/stories/${row.id}/edit`}
                                viewUrl={
                                    row.status === 'published'
                                        ? `/stories/${row.slug}`
                                        : undefined
                                }
                                onDelete={() => deleting.ask(row)}
                            />
                        ),
                    },
                ]}
            />

            <ConfirmDialog
                open={deleting.item !== null}
                title="Delete this story?"
                description={
                    deleting.item
                        ? `“${deleting.item.title}” will be removed from the site. This cannot be undone.`
                        : undefined
                }
                confirmLabel="Delete story"
                processing={deleting.processing}
                onConfirm={deleting.confirm}
                onClose={deleting.cancel}
            />
        </AdminLayout>
    );
}
