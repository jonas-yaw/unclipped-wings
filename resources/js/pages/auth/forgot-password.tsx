import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Button from '@/components/ui/button';
import TextField from '@/components/ui/text-field';
import AuthLayout from '@/layouts/auth-layout';
import { focusFirstError } from '@/lib/focus-first-error';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/forgot-password', { onError: focusFirstError });
    };

    return (
        <AuthLayout title="Reset password">
            {status && (
                <p
                    role="status"
                    className="mb-6 rounded-xl bg-sage-light px-4 py-3 text-sm"
                >
                    {status}
                </p>
            )}
            <form onSubmit={submit} className="flex flex-col gap-5">
                <TextField
                    id="email"
                    label="Email address"
                    type="email"
                    autoComplete="email"
                    autoFocus
                    required
                    value={data.email}
                    onChange={(value) => setData('email', value)}
                    error={errors.email}
                />
                <Button
                    type="submit"
                    disabled={processing}
                    className="w-full justify-center"
                >
                    Email reset link
                </Button>
                <Link
                    href="/login"
                    className="flex min-h-11 items-center justify-center text-sm font-medium text-green hover:text-teal"
                >
                    Back to log in
                </Link>
            </form>
        </AuthLayout>
    );
}
