import { Head, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import Footer from '@/components/site/footer';

type Props = {
    title?: string;
    description?: string;
    /** Page header or hero (contains the Nav); rendered before <main>. */
    header?: ReactNode;
    showCta?: boolean;
    children?: ReactNode;
};

export default function SiteLayout({
    title,
    description,
    header,
    showCta = true,
    children,
}: Props) {
    const { site } = usePage().props;

    return (
        <>
            <Head title={title}>
                <meta
                    head-key="description"
                    name="description"
                    content={description ?? site.footer.description}
                />
            </Head>
            <a
                href="#main"
                className="sr-only rounded-full bg-teal px-6 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
            >
                Skip to content
            </a>
            {header}
            <main id="main" tabIndex={-1} className="outline-none">
                {children}
            </main>
            <Footer showCta={showCta} />
        </>
    );
}
