import { router } from '@inertiajs/react';
import { useState } from 'react';
import Icon from '@/components/site/icon';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import AdminLayout from '@/layouts/admin-layout';
import { formatDateTime } from '@/lib/format';

type Props = {
    message: {
        id: number;
        name: string;
        contact: string;
        contact_type: 'email' | 'phone' | null;
        message: string;
        created_at: string;
    };
};

function contactHref(contact: string, type: Props['message']['contact_type']) {
    if (type === 'email') {
        return `mailto:${contact}`;
    }

    if (type === 'phone') {
        return `tel:${contact.replace(/[^\d+]/g, '')}`;
    }

    return null;
}

export default function ShowMessage({ message }: Props) {
    const [confirming, setConfirming] = useState(false);
    const [processing, setProcessing] = useState(false);
    const href = contactHref(message.contact, message.contact_type);

    const destroy = () =>
        router.delete(`/admin/messages/${message.id}`, {
            onStart: () => setProcessing(true),
            onFinish: () => {
                setProcessing(false);
                setConfirming(false);
            },
        });

    return (
        <AdminLayout title="Messages">
            <div className="mb-6">
                <Button
                    variant="ghost"
                    size="sm"
                    href="/admin/messages"
                    className="-ml-3.5"
                >
                    <Icon name="arrow-left" size={16} />
                    All messages
                </Button>
            </div>

            <Card className="max-w-3xl p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sand/70 pb-6">
                    <div>
                        <h1 className="font-serif text-[30px] leading-tight md:text-[34px]">
                            {message.name}
                        </h1>
                        <p className="mt-1 text-[15px]">
                            {href ? (
                                <a
                                    href={href}
                                    className="font-medium text-green underline underline-offset-4 hover:text-teal"
                                >
                                    {message.contact}
                                </a>
                            ) : (
                                message.contact
                            )}
                        </p>
                    </div>
                    <p className="text-sm text-teal-muted">
                        <time dateTime={message.created_at}>
                            {formatDateTime(message.created_at)}
                        </time>
                    </p>
                </div>

                <p className="pt-6 text-base leading-[1.75] whitespace-pre-line">
                    {message.message}
                </p>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-sand/70 pt-6">
                    <Button
                        variant="secondary"
                        onClick={() =>
                            router.post(`/admin/messages/${message.id}/unread`)
                        }
                    >
                        Mark as unread
                    </Button>
                    <Button
                        variant="danger"
                        onClick={() => setConfirming(true)}
                    >
                        <Icon name="trash" size={16} />
                        Delete
                    </Button>
                </div>
            </Card>

            <ConfirmDialog
                open={confirming}
                title="Delete this message?"
                description="This cannot be undone."
                confirmLabel="Delete message"
                processing={processing}
                onConfirm={destroy}
                onClose={() => setConfirming(false)}
            />
        </AdminLayout>
    );
}
