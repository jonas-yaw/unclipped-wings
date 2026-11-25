import { Head } from '@inertiajs/react';

export default function Home() {
    return (
        <>
            <Head title="Home" />
            <main className="mx-auto flex min-h-svh max-w-content items-center justify-center px-6">
                <h1 className="font-serif text-[clamp(2.75rem,8vw,5rem)] leading-[1.04] tracking-[-0.02em]">
                    Unclipped Wings
                </h1>
            </main>
        </>
    );
}
