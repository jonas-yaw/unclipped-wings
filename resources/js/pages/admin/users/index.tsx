import RowActions from '@/components/admin/row-actions';
import Button from '@/components/ui/button';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import DataTable from '@/components/ui/data-table';
import PageTitle from '@/components/ui/page-title';
import { useDelete } from '@/hooks/use-delete';
import AdminLayout from '@/layouts/admin-layout';
import { formatDate } from '@/lib/format';

type Row = {
    id: number;
    name: string;
    email: string;
    created_at: string | null;
    can_delete: boolean;
};

export default function UsersIndex({ users }: { users: Row[] }) {
    const deleting = useDelete<Row>((row) => `/admin/users/${row.id}`);

    return (
        <AdminLayout title="Admin users">
            <PageTitle
                title="Admin users"
                actions={
                    <Button href="/admin/users/create">New admin user</Button>
                }
            />

            <DataTable
                rows={users}
                rowKey={(row) => row.id}
                empty="No admin users."
                columns={[
                    {
                        key: 'name',
                        header: 'Name',
                        className: 'min-w-[160px] font-medium',
                        cell: (row) => row.name,
                    },
                    {
                        key: 'email',
                        header: 'Email',
                        cell: (row) => row.email,
                    },
                    {
                        key: 'created',
                        header: 'Created',
                        className: 'whitespace-nowrap text-teal-muted',
                        cell: (row) => formatDate(row.created_at),
                    },
                    {
                        key: 'actions',
                        header: 'Actions',
                        className: 'text-right',
                        cell: (row) => (
                            <RowActions
                                label={row.name}
                                onDelete={
                                    row.can_delete
                                        ? () => deleting.ask(row)
                                        : undefined
                                }
                            />
                        ),
                    },
                ]}
            />

            <ConfirmDialog
                open={deleting.item !== null}
                title="Delete this admin user?"
                description={
                    deleting.item
                        ? `${deleting.item.name} will no longer be able to log in. This cannot be undone.`
                        : undefined
                }
                confirmLabel="Delete user"
                processing={deleting.processing}
                onConfirm={deleting.confirm}
                onClose={deleting.cancel}
            />
        </AdminLayout>
    );
}
