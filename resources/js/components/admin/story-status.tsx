import Badge from '@/components/ui/badge';

export type StoryStatus = 'published' | 'scheduled' | 'draft';

const labels: Record<
    StoryStatus,
    { label: string; tone: 'green' | 'blue' | 'neutral' }
> = {
    published: { label: 'Published', tone: 'green' },
    scheduled: { label: 'Scheduled', tone: 'blue' },
    draft: { label: 'Draft', tone: 'neutral' },
};

export default function StoryStatusBadge({ status }: { status: StoryStatus }) {
    return <Badge tone={labels[status].tone}>{labels[status].label}</Badge>;
}
