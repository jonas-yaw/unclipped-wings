import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import PageTitle from '@/components/ui/page-title';
import TextField from '@/components/ui/text-field';
import AdminLayout from '@/layouts/admin-layout';
import { focusFirstError } from '@/lib/focus-first-error';

type Settings = {
    phone: string;
    email: string;
    address: string;
    emergency_number: string;
    instagram_url: string;
    facebook_url: string;
    notify_email: string;
};

const sections: {
    heading: string;
    fields: {
        key: keyof Settings;
        label: string;
        type?: string;
        required?: boolean;
    }[];
}[] = [
    {
        heading: 'Contact details',
        fields: [
            { key: 'phone', label: 'Phone', type: 'tel', required: true },
            { key: 'email', label: 'Email', type: 'email', required: true },
            { key: 'address', label: 'Address', required: true },
            { key: 'emergency_number', label: 'Emergency number', type: 'tel' },
        ],
    },
    {
        heading: 'Social links',
        fields: [
            { key: 'instagram_url', label: 'Instagram URL', type: 'url' },
            { key: 'facebook_url', label: 'Facebook URL', type: 'url' },
        ],
    },
    {
        heading: 'Notifications',
        fields: [
            {
                key: 'notify_email',
                label: 'Send contact form messages to',
                type: 'email',
            },
        ],
    },
];

export default function SettingsPage({ settings }: { settings: Settings }) {
    const { data, setData, put, processing, errors } =
        useForm<Settings>(settings);

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        put('/admin/settings', {
            preserveScroll: true,
            onError: focusFirstError,
        });
    };

    return (
        <AdminLayout title="Settings">
            <PageTitle title="Settings" />

            <form
                onSubmit={onSubmit}
                noValidate
                className="flex max-w-3xl flex-col gap-6"
            >
                {sections.map((section) => (
                    <Card key={section.heading} className="p-6 md:p-8">
                        <h2 className="mb-6 text-lg font-semibold">
                            {section.heading}
                        </h2>
                        <div className="grid gap-6 md:grid-cols-2">
                            {section.fields.map((field) => (
                                <TextField
                                    key={field.key}
                                    id={field.key}
                                    label={field.label}
                                    type={field.type}
                                    required={field.required}
                                    value={data[field.key]}
                                    onChange={(value) =>
                                        setData(field.key, value)
                                    }
                                    error={errors[field.key]}
                                />
                            ))}
                        </div>
                    </Card>
                ))}

                <div>
                    <Button type="submit" disabled={processing}>
                        Save settings
                    </Button>
                </div>
            </form>
        </AdminLayout>
    );
}
