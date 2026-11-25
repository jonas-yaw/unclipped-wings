import { Link } from '@inertiajs/react';
import MoveButtons from '@/components/admin/move-buttons';
import RowActions from '@/components/admin/row-actions';
import StatusBadge from '@/components/admin/status-badge';
import Icon from '@/components/site/icon';
import Button from '@/components/ui/button';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import DataTable from '@/components/ui/data-table';
import PageTitle from '@/components/ui/page-title';
import { useDelete } from '@/hooks/use-delete';
import AdminLayout from '@/layouts/admin-layout';
import type { Activity } from '@/types/site';

type Row = {
    id: number;
    title: string;
    icon: Activity['icon'];
    is_published: boolean;
    is_first: boolean;
    is_last: boolean;
};

export default function ActivitiesIndex({ activities }: { activities: Row[] }) {
    const deleting = useDelete<Row>((row) => `/admin/activities/${row.id}`);

    return (
        <AdminLayout title="Activities">
            <PageTitle
                title="Activities"
                actions={
                    <Button href="/admin/activities/create">
                        New activity
                    </Button>
                }
            />

            <DataTable
                rows={activities}
                rowKey={(row) => row.id}
                empty="No activities yet."
                columns={[
                    {
                        key: 'title',
                        header: 'Title',
                        className: 'min-w-[220px]',
                        cell: (row) => (
                            <div className="flex items-center gap-3">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush text-green">
                                    <Icon
                                        name={row.icon}
                                        size={18}
                                        strokeWidth={1.6}
                                    />
                                </span>
                                <Link
                                    href={`/admin/activities/${row.id}/edit`}
                                    className="font-medium text-teal hover:text-green"
                                >
                                    {row.title}
                                </Link>
                            </div>
                        ),
                    },
                    {
                        key: 'status',
                        header: 'Status',
                        cell: (row) => (
                            <StatusBadge
                                status={
                                    row.is_published ? 'published' : 'draft'
                                }
                            />
                        ),
                    },
                    {
                        key: 'order',
                        header: 'Order',
                        cell: (row) => (
                            <MoveButtons
                                url={`/admin/activities/${row.id}/move`}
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
                                editUrl={`/admin/activities/${row.id}/edit`}
                                onDelete={() => deleting.ask(row)}
                            />
                        ),
                    },
                ]}
            />

            <ConfirmDialog
                open={deleting.item !== null}
                title="Delete this activity?"
                description={
                    deleting.item
                        ? `“${deleting.item.title}” will be removed from the site. This cannot be undone.`
                        : undefined
                }
                confirmLabel="Delete activity"
                processing={deleting.processing}
                onConfirm={deleting.confirm}
                onClose={deleting.cancel}
            />
        </AdminLayout>
    );
}
