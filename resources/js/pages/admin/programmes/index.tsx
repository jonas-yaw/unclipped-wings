import { Link } from '@inertiajs/react';
import MoveButtons from '@/components/admin/move-buttons';
import RowActions from '@/components/admin/row-actions';
import StatusBadge from '@/components/admin/status-badge';
import Button from '@/components/ui/button';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import DataTable from '@/components/ui/data-table';
import PageTitle from '@/components/ui/page-title';
import { useDelete } from '@/hooks/use-delete';
import AdminLayout from '@/layouts/admin-layout';

type Row = {
    id: number;
    title: string;
    image_url: string | null;
    image_position: string;
    is_published: boolean;
    is_first: boolean;
    is_last: boolean;
};

export default function ProgrammesIndex({ programmes }: { programmes: Row[] }) {
    const deleting = useDelete<Row>((row) => `/admin/programmes/${row.id}`);

    return (
        <AdminLayout title="Programmes">
            <PageTitle
                title="Programmes"
                actions={
                    <Button href="/admin/programmes/create">
                        New programme
                    </Button>
                }
            />

            <DataTable
                rows={programmes}
                rowKey={(row) => row.id}
                empty="No programmes yet."
                columns={[
                    {
                        key: 'image',
                        header: <span className="sr-only">Image</span>,
                        className: 'w-[88px]',
                        cell: (row) =>
                            row.image_url ? (
                                <img
                                    src={row.image_url}
                                    alt=""
                                    className="size-14 rounded-xl bg-blush object-cover"
                                    style={{
                                        objectPosition: row.image_position,
                                    }}
                                />
                            ) : (
                                <span className="block size-14 rounded-xl bg-sand/60" />
                            ),
                    },
                    {
                        key: 'title',
                        header: 'Title',
                        className: 'min-w-[200px]',
                        cell: (row) => (
                            <Link
                                href={`/admin/programmes/${row.id}/edit`}
                                className="font-medium text-teal hover:text-green"
                            >
                                {row.title}
                            </Link>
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
                                url={`/admin/programmes/${row.id}/move`}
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
                                editUrl={`/admin/programmes/${row.id}/edit`}
                                onDelete={() => deleting.ask(row)}
                            />
                        ),
                    },
                ]}
            />

            <ConfirmDialog
                open={deleting.item !== null}
                title="Delete this programme?"
                description={
                    deleting.item
                        ? `“${deleting.item.title}” will be removed from the site. This cannot be undone.`
                        : undefined
                }
                confirmLabel="Delete programme"
                processing={deleting.processing}
                onConfirm={deleting.confirm}
                onClose={deleting.cancel}
            />
        </AdminLayout>
    );
}
