import { usePage } from '@inertiajs/react';
import Button from '@/components/site/button';
import PageHeader from '@/components/site/page-header';
import SiteLayout from '@/layouts/site-layout';

type ErrorContent = {
    not_found: { title: string };
    server: { title: string; text: string };
    home: { label: string; href: string };
};

type Props = { status: 404 | 500; content: ErrorContent };

export default function ErrorPage({ status, content: errors }: Props) {
    const { site, settings } = usePage().props;
    const title = status === 404 ? errors.not_found.title : errors.server.title;
    const intro =
        status === 500 && settings.phone
            ? errors.server.text.replace(':phone', settings.phone)
            : undefined;

    return (
        <SiteLayout
            title={title}
            showCta={false}
            header={
                <PageHeader
                    title={title}
                    intro={intro}
                    className="pb-10 md:pb-14"
                />
            }
        >
            <div className="flex flex-wrap justify-center gap-3 px-6 pb-24">
                <Button href={errors.home.href}>{errors.home.label}</Button>
                <Button href={site.nav_cta.href} variant="outline">
                    {site.nav_cta.label}
                </Button>
            </div>
        </SiteLayout>
    );
}
