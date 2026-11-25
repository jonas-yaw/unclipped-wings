import StoryForm from '@/components/admin/story-form';
import PageTitle from '@/components/ui/page-title';
import AdminLayout from '@/layouts/admin-layout';

type Props = {
    defaults: { privacy_note: string };
};

export default function CreateStory({ defaults }: Props) {
    return (
        <AdminLayout title="Stories">
            <PageTitle title="New story" />
            <StoryForm
                action="/admin/stories"
                method="post"
                submitLabel="Create story"
                initial={{
                    title: '',
                    slug: '',
                    excerpt: '',
                    body: '',
                    privacy_note: defaults.privacy_note,
                    tint: 'blush',
                    is_published: false,
                    published_at: '',
                }}
            />
        </AdminLayout>
    );
}
