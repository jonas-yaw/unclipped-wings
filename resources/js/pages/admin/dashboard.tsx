import { Link } from '@inertiajs/react';
import Badge from '@/components/ui/badge';
import Card from '@/components/ui/card';
import DataTable from '@/components/ui/data-table';
import PageTitle from '@/components/ui/page-title';
import AdminLayout from '@/layouts/admin-layout';
import { formatDate } from '@/lib/format';

type Message = {
    id: number;
    name: string;
    contact: string;
    excerpt: string;
    read: boolean;
    created_at: string;
};

type Props = {
    stats: {
        unreadMessages: number;
        publishedStories: number;
        programmes: number;
    };
    latestMessages: Message[];
};

export default function Dashboard({ stats, latestMessages }: Props) {
    const cards = [
        { label: 'Unread messages', value: stats.unreadMessages },
        { label: 'Published stories', value: stats.publishedStories },
        { label: 'Programmes', value: stats.programmes },
    ];

    return (
        <AdminLayout title="Dashboard">
            <PageTitle title="Dashboard" />

            <div className="grid gap-4 sm:grid-cols-3">
                {cards.map((card) => (
                    <Card key={card.label} className="px-6 py-5">
                        <p className="text-sm text-teal-muted">{card.label}</p>
                        <p className="mt-1 font-serif text-[44px] leading-none tabular-nums">
                            {card.value}
                        </p>
                    </Card>
                ))}
            </div>

            <h2 className="mt-12 mb-4 text-lg font-semibold">
                Latest messages
            </h2>
            <DataTable
                rows={latestMessages}
                rowKey={(row) => row.id}
                empty="No messages yet."
                rowClassName={(row) =>
                    row.read ? undefined : 'bg-sage-light/40'
                }
                columns={[
                    {
                        key: 'name',
                        header: 'From',
                        cell: (row) => (
                            <Link
                                href={`/admin/messages/${row.id}`}
                                className="font-medium text-teal hover:text-green"
                            >
                                {row.name}
                                {!row.read && (
                                    <Badge tone="green" className="ml-2">
                                        New
                                    </Badge>
                                )}
                            </Link>
                        ),
                    },
                    {
                        key: 'message',
                        header: 'Message',
                        cell: (row) => (
                            <span className="line-clamp-1 text-teal-muted">
                                {row.excerpt}
                            </span>
                        ),
                    },
                    {
                        key: 'date',
                        header: 'Received',
                        className: 'whitespace-nowrap text-teal-muted',
                        cell: (row) => formatDate(row.created_at),
                    },
                ]}
            />
        </AdminLayout>
    );
}
