import type { ActivityFormData } from '@/components/admin/activity-form';
import ActivityForm from '@/components/admin/activity-form';
import PageTitle from '@/components/ui/page-title';
import AdminLayout from '@/layouts/admin-layout';

type Props = {
    activity: ActivityFormData & { id: number };
};

export default function EditActivity({ activity }: Props) {
    const { id, ...fields } = activity;

    return (
        <AdminLayout title="Activities">
            <PageTitle title="Edit activity" />
            <ActivityForm
                action={`/admin/activities/${id}`}
                method="put"
                submitLabel="Save"
                initial={fields}
            />
        </AdminLayout>
    );
}
