import ActivityForm from '@/components/admin/activity-form';
import PageTitle from '@/components/ui/page-title';
import AdminLayout from '@/layouts/admin-layout';

export default function CreateActivity() {
    return (
        <AdminLayout title="Activities">
            <PageTitle title="New activity" />
            <ActivityForm
                action="/admin/activities"
                method="post"
                submitLabel="Create activity"
                initial={{
                    title: '',
                    description: '',
                    icon: 'chat',
                    is_published: true,
                }}
            />
        </AdminLayout>
    );
}
