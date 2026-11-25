import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Button from '@/components/ui/button';
import TextField from '@/components/ui/text-field';
import AuthLayout from '@/layouts/auth-layout';
import { focusFirstError } from '@/lib/focus-first-error';

type Props = {
    token: string;
    email: string;
};

export default function ResetPassword({ token, email }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/reset-password', {
            onError: focusFirstError,
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout title="Choose a new password">
            <form onSubmit={submit} className="flex flex-col gap-5">
                <TextField
                    id="email"
                    label="Email address"
                    type="email"
                    autoComplete="email"
                    readOnly
                    value={data.email}
                    onChange={(value) => setData('email', value)}
                    error={errors.email}
                />
                <TextField
                    id="password"
                    label="New password"
                    type="password"
                    autoComplete="new-password"
                    autoFocus
                    required
                    value={data.password}
                    onChange={(value) => setData('password', value)}
                    error={errors.password}
                />
                <TextField
                    id="password_confirmation"
                    label="Confirm password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={data.password_confirmation}
                    onChange={(value) =>
                        setData('password_confirmation', value)
                    }
                    error={errors.password_confirmation}
                />
                <Button
                    type="submit"
                    disabled={processing}
                    className="w-full justify-center"
                >
                    Reset password
                </Button>
            </form>
        </AuthLayout>
    );
}
