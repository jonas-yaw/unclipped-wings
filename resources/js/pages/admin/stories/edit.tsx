import type { StoryFormData } from '@/components/admin/story-form';
import StoryForm from '@/components/admin/story-form';
import type { StoryStatus } from '@/components/admin/story-status';
import Icon from '@/components/site/icon';
import Button from '@/components/ui/button';
import PageTitle from '@/components/ui/page-title';
import AdminLayout from '@/layouts/admin-layout';

type Props = {
    story: Omit<StoryFormData, 'published_at'> & {
        id: number;
        published_at: string | null;
        status: StoryStatus;
    };
};

export default function EditStory({ story }: Props) {
    const { id, status, ...fields } = story;

    return (
        <AdminLayout title="Stories">
            <PageTitle
                title="Edit story"
                actions={
                    status === 'published' && (
                        <Button
                            variant="secondary"
                            href={`/stories/${story.slug}`}
                            external
                            target="_blank"
                            rel="noopener"
                        >
                            View on site
                            <Icon name="external" size={16} />
                        </Button>
                    )
                }
            />
            <StoryForm
                action={`/admin/stories/${id}`}
                method="put"
                submitLabel="Save"
                initial={{ ...fields, published_at: fields.published_at ?? '' }}
            />
        </AdminLayout>
    );
}
