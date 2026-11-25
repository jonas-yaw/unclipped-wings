import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import PageTitle from '@/components/ui/page-title';
import TextField from '@/components/ui/text-field';
import AdminLayout from '@/layouts/admin-layout';
import { focusFirstError } from '@/lib/focus-first-error';

export default function CreateUser() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/admin/users', {
            preserveScroll: true,
            onError: (errors) => {
                setData((current) => ({
                    ...current,
                    password: '',
                    password_confirmation: '',
                }));
                focusFirstError(errors);
            },
        });
    };

    return (
        <AdminLayout title="Admin users">
            <PageTitle title="New admin user" />

            <form onSubmit={onSubmit} noValidate className="max-w-xl">
                <Card className="flex flex-col gap-6 p-6 md:p-8">
                    <TextField
                        id="name"
                        label="Name"
                        required
                        autoComplete="off"
                        value={data.name}
                        onChange={(value) => setData('name', value)}
                        error={errors.name}
                    />
                    <TextField
                        id="email"
                        label="Email"
                        type="email"
                        required
                        autoComplete="off"
                        value={data.email}
                        onChange={(value) => setData('email', value)}
                        error={errors.email}
                    />
                    <TextField
                        id="password"
                        label="Password"
                        type="password"
                        required
                        autoComplete="new-password"
                        value={data.password}
                        onChange={(value) => setData('password', value)}
                        error={errors.password}
                    />
                    <TextField
                        id="password_confirmation"
                        label="Confirm password"
                        type="password"
                        required
                        autoComplete="new-password"
                        value={data.password_confirmation}
                        onChange={(value) =>
                            setData('password_confirmation', value)
                        }
                        error={errors.password_confirmation}
                    />
                </Card>

                <div className="mt-6 flex flex-wrap gap-3">
                    <Button type="submit" disabled={processing}>
                        Create admin user
                    </Button>
                    <Button variant="secondary" href="/admin/users">
                        Cancel
                    </Button>
                </div>
            </form>
        </AdminLayout>
    );
}
