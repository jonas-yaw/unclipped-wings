import Badge from '@/components/ui/badge';

export type Status = 'published' | 'scheduled' | 'draft';

const labels: Record<
    Status,
    { label: string; tone: 'green' | 'blue' | 'neutral' }
> = {
    published: { label: 'Published', tone: 'green' },
    scheduled: { label: 'Scheduled', tone: 'blue' },
    draft: { label: 'Draft', tone: 'neutral' },
};

export default function StatusBadge({ status }: { status: Status }) {
    return <Badge tone={labels[status].tone}>{labels[status].label}</Badge>;
}
