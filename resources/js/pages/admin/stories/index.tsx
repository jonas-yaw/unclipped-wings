import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import type { StoryStatus } from '@/components/admin/story-status';
import StoryStatusBadge from '@/components/admin/story-status';
import Icon from '@/components/site/icon';
import Button from '@/components/ui/button';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import DataTable from '@/components/ui/data-table';
import PageTitle from '@/components/ui/page-title';
import SearchInput from '@/components/ui/search-input';
import AdminLayout from '@/layouts/admin-layout';
import { formatDate } from '@/lib/format';
import type { Paginated } from '@/types/admin';

type Row = {
    id: number;
    title: string;
    slug: string;
    status: StoryStatus;
    published_at: string | null;
    is_first: boolean;
    is_last: boolean;
};

type Props = {
    stories: Paginated<Row>;
    filters: { search: string };
};

export default function StoriesIndex({ stories, filters }: Props) {
    const [deleting, setDeleting] = useState<Row | null>(null);
    const [processing, setProcessing] = useState(false);

    const move = (row: Row, direction: 'up' | 'down') =>
        router.post(
            `/admin/stories/${row.id}/move`,
            { direction },
            { preserveScroll: true, preserveState: true },
        );

    const destroy = () => {
        if (!deleting) {
            return;
        }

        router.delete(`/admin/stories/${deleting.id}`, {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onFinish: () => {
                setProcessing(false);
                setDeleting(null);
            },
        });
    };

    return (
        <AdminLayout title="Stories">
            <PageTitle
                title="Stories"
                actions={
                    <Button href="/admin/stories/create">New story</Button>
                }
            />

            <div className="mb-5">
                <SearchInput
                    value={filters.search}
                    label="Search stories"
                    url="/admin/stories"
                />
            </div>

            <DataTable
                rows={stories.data}
                rowKey={(row) => row.id}
                links={stories.links}
                empty={
                    filters.search
                        ? 'No stories match your search.'
                        : 'No stories yet.'
                }
                columns={[
                    {
                        key: 'title',
                        header: 'Title',
                        className: 'min-w-[220px]',
                        cell: (row) => (
                            <Link
                                href={`/admin/stories/${row.id}/edit`}
                                className="font-medium text-teal hover:text-green"
                            >
                                {row.title}
                            </Link>
                        ),
                    },
                    {
                        key: 'status',
                        header: 'Status',
                        cell: (row) => <StoryStatusBadge status={row.status} />,
                    },
                    {
                        key: 'published',
                        header: 'Published',
                        className: 'whitespace-nowrap text-teal-muted',
                        cell: (row) => formatDate(row.published_at),
                    },
                    {
                        key: 'order',
                        header: 'Order',
                        cell: (row) => (
                            <div className="flex gap-1">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    disabled={row.is_first}
                                    onClick={() => move(row, 'up')}
                                >
                                    <Icon name="chevron-up" size={18} />
                                    <span className="sr-only">
                                        Move up: {row.title}
                                    </span>
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    disabled={row.is_last}
                                    onClick={() => move(row, 'down')}
                                >
                                    <Icon name="chevron-down" size={18} />
                                    <span className="sr-only">
                                        Move down: {row.title}
                                    </span>
                                </Button>
                            </div>
                        ),
                    },
                    {
                        key: 'actions',
                        header: 'Actions',
                        className: 'text-right',
                        cell: (row) => (
                            <div className="flex justify-end gap-1">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    href={`/admin/stories/${row.id}/edit`}
                                >
                                    <Icon name="edit" size={18} />
                                    <span className="sr-only">
                                        Edit: {row.title}
                                    </span>
                                </Button>
                                {row.status === 'published' && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        href={`/stories/${row.slug}`}
                                        external
                                        target="_blank"
                                        rel="noopener"
                                    >
                                        <Icon name="external" size={18} />
                                        <span className="sr-only">
                                            View on site: {row.title} (opens in
                                            a new tab)
                                        </span>
                                    </Button>
                                )}
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setDeleting(row)}
                                    className="text-danger"
                                >
                                    <Icon name="trash" size={18} />
                                    <span className="sr-only">
                                        Delete: {row.title}
                                    </span>
                                </Button>
                            </div>
                        ),
                    },
                ]}
            />

            <ConfirmDialog
                open={deleting !== null}
                title="Delete this story?"
                description={
                    deleting
                        ? `“${deleting.title}” will be removed from the site. This cannot be undone.`
                        : undefined
                }
                confirmLabel="Delete story"
                processing={processing}
                onConfirm={destroy}
                onClose={() => setDeleting(null)}
            />
        </AdminLayout>
    );
}
