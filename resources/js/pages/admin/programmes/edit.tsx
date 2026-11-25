import type { ProgrammeFormData } from '@/components/admin/programme-form';
import ProgrammeForm from '@/components/admin/programme-form';
import PageTitle from '@/components/ui/page-title';
import AdminLayout from '@/layouts/admin-layout';

type Props = {
    programme: ProgrammeFormData & { id: number; image_url: string | null };
};

export default function EditProgramme({ programme }: Props) {
    const { id, image_url, ...fields } = programme;

    return (
        <AdminLayout title="Programmes">
            <PageTitle title="Edit programme" />
            <ProgrammeForm
                action={`/admin/programmes/${id}`}
                method="put"
                submitLabel="Save"
                imageUrl={image_url}
                initial={fields}
            />
        </AdminLayout>
    );
}
