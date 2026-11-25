import { Head, usePage } from '@inertiajs/react';
import { formatTitle } from '@/lib/title';

type Props = {
    title?: string;
    description: string;
    type?: 'website' | 'article';
};

/** Title, description, canonical, Open Graph and Twitter tags. */
export default function Seo({ title, description, type = 'website' }: Props) {
    const { seo, site } = usePage().props;
    const fullTitle = formatTitle(title);

    return (
        <Head title={title}>
            <meta
                head-key="description"
                name="description"
                content={description}
            />
            <link head-key="canonical" rel="canonical" href={seo.canonical} />
            <meta head-key="og:type" property="og:type" content={type} />
            <meta
                head-key="og:site_name"
                property="og:site_name"
                content={site.name}
            />
            <meta head-key="og:locale" property="og:locale" content="en_GB" />
            <meta head-key="og:title" property="og:title" content={fullTitle} />
            <meta
                head-key="og:description"
                property="og:description"
                content={description}
            />
            <meta head-key="og:url" property="og:url" content={seo.canonical} />
            <meta head-key="og:image" property="og:image" content={seo.image} />
            <meta
                head-key="og:image:width"
                property="og:image:width"
                content="1200"
            />
            <meta
                head-key="og:image:height"
                property="og:image:height"
                content="630"
            />
            <meta
                head-key="og:image:alt"
                property="og:image:alt"
                content={site.name}
            />
            <meta
                head-key="twitter:card"
                name="twitter:card"
                content="summary_large_image"
            />
            <meta
                head-key="twitter:title"
                name="twitter:title"
                content={fullTitle}
            />
            <meta
                head-key="twitter:description"
                name="twitter:description"
                content={description}
            />
            <meta
                head-key="twitter:image"
                name="twitter:image"
                content={seo.image}
            />
        </Head>
    );
}
