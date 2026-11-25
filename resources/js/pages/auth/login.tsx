import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Button from '@/components/ui/button';
import TextField from '@/components/ui/text-field';
import AuthLayout from '@/layouts/auth-layout';
import { focusFirstError } from '@/lib/focus-first-error';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/login', {
            onError: focusFirstError,
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout title="Log in">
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
                <TextField
                    id="password"
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={data.password}
                    onChange={(value) => setData('password', value)}
                    error={errors.password}
                    aside={
                        canResetPassword ? (
                            <Link
                                href="/forgot-password"
                                className="text-sm font-medium text-green hover:text-teal"
                            >
                                Forgot password?
                            </Link>
                        ) : undefined
                    }
                />
                <label className="flex min-h-11 items-center gap-3 self-start text-sm">
                    <input
                        type="checkbox"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                        className="size-5 rounded accent-green"
                    />
                    Remember me
                </label>
                <Button
                    type="submit"
                    disabled={processing}
                    className="w-full justify-center"
                >
                    Log in
                </Button>
            </form>
        </AuthLayout>
    );
}
