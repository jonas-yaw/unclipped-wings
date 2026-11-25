import { Link } from '@inertiajs/react';
import Button from '@/components/site/button';
import Container from '@/components/site/container';
import CurvedBand from '@/components/site/curved-band';
import Icon from '@/components/site/icon';
import type { IconName } from '@/components/site/icon';
import PageHeader from '@/components/site/page-header';
import SiteLayout from '@/layouts/site-layout';
import { responsive } from '@/lib/images';
import { bgTint, borderTint } from '@/lib/tints';
import { cn } from '@/lib/utils';

type CopyLink = { label: string; href: string };

type Pillar = {
    title: string;
    text: string;
    theme: 'light' | 'dark';
    image: string;
    position: string;
    alt: string;
};

type Value = {
    title: string;
    text: string;
    icon: IconName;
    tint: string;
    border: string;
    chip: string;
};

type Props = {
    content: {
        title: string;
        intro: string;
        who_we_are: string;
        pillars: Pillar[];
        values_heading: string;
        values_text: string;
        values_button: CopyLink;
        portrait: { src: string; alt: string };
        cta_tile: { heading: string; link: CopyLink };
        closing: { quote: string; text: string };
    };
    values: Value[];
};

const h2 =
    'font-serif text-[clamp(2.25rem,3vw+1.25rem,3.5rem)] leading-[1.06] tracking-[-0.015em]';

const tileImages = [
    { src: '/images/focus-mothers.jpg', position: '50% 30%' },
    { src: '/images/collage-selfie.jpg', position: '50% 50%' },
    { src: '/images/focus-families.jpg', position: '50% 40%' },
];

export default function About({ content, values }: Props) {
    return (
        <SiteLayout
            title="About us"
            description={content.intro}
            header={
                <PageHeader
                    title={content.title}
                    intro={content.intro}
                    active="about"
                    className="md:pb-[140px]"
                />
            }
        >
            <CurvedBand heading="Who we are" text={content.who_we_are}>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
                    {content.pillars.map((pillar) => (
                        <PillarCard key={pillar.title} pillar={pillar} />
                    ))}
                </div>
            </CurvedBand>

            <Container className="pt-[88px] md:pt-[140px]">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-x-[72px] gap-y-6 md:mb-14">
                    <h2 className={cn(h2, 'flex-[1_1_420px]')}>
                        {content.values_heading}
                    </h2>
                    <div className="max-w-[520px] flex-[1_1_420px]">
                        <p className="text-[17px] leading-[1.75] text-teal-muted">
                            {content.values_text}
                        </p>
                        <Button
                            href={content.values_button.href}
                            variant="dark"
                            className="mt-7 gap-2"
                        >
                            {content.values_button.label}
                            <Icon
                                name="arrow-up-right"
                                size={16}
                                strokeWidth={2}
                            />
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-5">
                    <img
                        {...responsive(
                            content.portrait.src,
                            '(min-width: 768px) 400px, calc(100vw - 48px)',
                        )}
                        alt={content.portrait.alt}
                        loading="lazy"
                        className="block size-full min-h-[300px] rounded-card bg-sage-pale object-cover object-[50%_30%]"
                    />
                    {values.map((value) => (
                        <article
                            key={value.title}
                            className={cn(
                                'flex min-h-[300px] flex-col gap-3.5 rounded-card border p-8',
                                bgTint[value.tint],
                                borderTint[value.border],
                            )}
                        >
                            <span
                                className={cn(
                                    'flex size-12 items-center justify-center rounded-full text-green',
                                    bgTint[value.chip],
                                )}
                            >
                                <Icon
                                    name={value.icon}
                                    size={22}
                                    strokeWidth={1.6}
                                />
                            </span>
                            <h3 className="mt-auto font-serif text-[32px] leading-[1.1]">
                                {value.title}
                            </h3>
                            <p className="text-[15px] leading-[1.7] text-teal-muted">
                                {value.text}
                            </p>
                        </article>
                    ))}
                    <Link
                        href={content.cta_tile.link.href}
                        className="flex min-h-[300px] flex-col gap-3.5 rounded-card bg-green p-8 text-white no-underline"
                    >
                        <span className="flex">
                            {tileImages.map((img, i) => (
                                <img
                                    key={img.src}
                                    {...responsive(img.src, '52px')}
                                    alt=""
                                    loading="lazy"
                                    className={cn(
                                        'size-[52px] rounded-full border-[3px] border-green object-cover',
                                        i > 0 && '-ml-3.5',
                                    )}
                                    style={{ objectPosition: img.position }}
                                />
                            ))}
                        </span>
                        <span className="mt-auto font-serif text-[32px] leading-[1.1]">
                            {content.cta_tile.heading}
                        </span>
                        <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-white/95">
                            {content.cta_tile.link.label}
                            <Icon
                                name="arrow-up-right"
                                size={16}
                                strokeWidth={2}
                            />
                        </span>
                    </Link>
                </div>
            </Container>

            <Container className="pt-[88px] pb-[88px] md:pt-[140px] md:pb-[140px]">
                <div className="mx-auto max-w-[900px] border-t border-sand pt-16 text-center">
                    <p className="font-serif text-[clamp(1.75rem,1.5vw+1.25rem,2.375rem)] leading-[1.3]">
                        {content.closing.quote}
                    </p>
                    <p className="mx-auto mt-7 max-w-[680px] text-[17px] leading-[1.75] text-teal-muted">
                        {content.closing.text}
                    </p>
                </div>
            </Container>
        </SiteLayout>
    );
}

function PillarCard({ pillar }: { pillar: Pillar }) {
    const dark = pillar.theme === 'dark';

    return (
        <article
            className={cn(
                'flex min-h-[520px] flex-col overflow-hidden rounded-card',
                dark ? 'bg-teal text-white' : 'bg-white text-teal',
            )}
        >
            <div className="flex flex-col gap-4 px-8 pt-9 pb-7 md:px-9">
                <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-[32px] leading-[1.1]">
                        {pillar.title}
                    </h3>
                    <Icon name="arrow-up-right" size={22} strokeWidth={1.8} />
                </div>
                <p
                    className={cn(
                        'text-base leading-[1.7]',
                        dark ? 'text-mint' : 'text-teal-muted',
                    )}
                >
                    {pillar.text}
                </p>
            </div>
            <img
                {...responsive(
                    pillar.image,
                    '(min-width: 768px) 400px, calc(100vw - 48px)',
                )}
                alt={pillar.alt}
                loading="lazy"
                className="mt-auto ml-8 block h-[230px] w-[calc(100%-2rem)] rounded-tl-[24px] object-cover md:ml-9 md:w-[calc(100%-2.25rem)]"
                style={{ objectPosition: pillar.position }}
            />
        </article>
    );
}
