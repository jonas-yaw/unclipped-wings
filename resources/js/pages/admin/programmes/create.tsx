import ProgrammeForm from '@/components/admin/programme-form';
import PageTitle from '@/components/ui/page-title';
import AdminLayout from '@/layouts/admin-layout';

export default function CreateProgramme() {
    return (
        <AdminLayout title="Programmes">
            <PageTitle title="New programme" />
            <ProgrammeForm
                action="/admin/programmes"
                method="post"
                submitLabel="Create programme"
                initial={{
                    title: '',
                    slug: '',
                    description: '',
                    image_position: '50% 50%',
                    is_published: true,
                }}
            />
        </AdminLayout>
    );
}
