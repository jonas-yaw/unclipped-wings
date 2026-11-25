import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import BackToTop from '@/components/site/back-to-top';
import Footer from '@/components/site/footer';
import Seo from '@/components/site/seo';

type Props = {
    title?: string;
    description?: string;
    /** Page header or hero (contains the Nav); rendered before <main>. */
    header?: ReactNode;
    showCta?: boolean;
    type?: 'website' | 'article';
    children?: ReactNode;
};

export default function SiteLayout({
    title,
    description,
    header,
    showCta = true,
    type,
    children,
}: Props) {
    const { site } = usePage().props;

    return (
        <>
            <Seo
                title={title}
                description={description ?? site.footer.description}
                type={type}
            />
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
            <BackToTop />
        </>
    );
}
