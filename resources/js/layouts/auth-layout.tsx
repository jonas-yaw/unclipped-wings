import { Head, Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export default function AuthLayout({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    return (
        <>
            <Head title={title}>
                <meta name="robots" content="noindex, nofollow" />
            </Head>
            <main className="flex min-h-svh flex-col items-center justify-center bg-ivory px-4 py-12 text-teal">
                <Link href="/" className="mb-8">
                    <img
                        src="/images/brand/logo.png"
                        alt="Unclipped Wings"
                        width={180}
                        height={72}
                        className="h-14 w-auto"
                    />
                </Link>
                <div className="w-full max-w-[420px] rounded-panel bg-white px-6 py-9 md:px-10">
                    <h1 className="mb-7 text-center font-serif text-[32px] leading-tight">
                        {title}
                    </h1>
                    {children}
                </div>
            </main>
        </>
    );
}
