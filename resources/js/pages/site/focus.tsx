import { usePage } from '@inertiajs/react';
import Container from '@/components/site/container';
import CurvedBand from '@/components/site/curved-band';
import Icon from '@/components/site/icon';
import type { IconName } from '@/components/site/icon';
import PageHeader from '@/components/site/page-header';
import { useMediaQuery } from '@/hooks/use-media-query';
import SiteLayout from '@/layouts/site-layout';
import { curveClip } from '@/lib/curve-clip';
import { responsive } from '@/lib/images';
import { bgTint } from '@/lib/tints';
import { cn } from '@/lib/utils';

type Area = { title: string; tint: string; icon: IconName };

type Props = {
    content: {
        title: string;
        intro: string;
        lead: string;
        image: { src: string; alt: string };
        band: { heading: string; text: string };
        areas: Area[];
        closing: { statement: string; text: string };
        emergency: string;
    };
};

export default function Focus({ content }: Props) {
    const { settings } = usePage().props;
    const multiColumn = useMediaQuery('(min-width: 900px)', true);
    const [before, after] = content.emergency.split(':number');

    return (
        <SiteLayout
            title="Our focus"
            description={content.intro}
            header={
                <PageHeader
                    title={content.title}
                    intro={content.intro}
                    active="focus"
                />
            }
        >
            <Container className="flex flex-wrap items-center gap-10 pt-6 md:gap-[72px]">
                <p className="min-w-0 flex-[1_1_480px] text-[19px] leading-[1.6] md:text-[22px]">
                    {content.lead}
                </p>
                <img
                    {...responsive(
                        content.image.src,
                        '(min-width: 768px) 560px, calc(100vw - 48px)',
                    )}
                    alt={content.image.alt}
                    fetchPriority="high"
                    className="block h-[320px] min-w-0 flex-[1_1_400px] rounded-panel-lg bg-blush object-cover object-[50%_35%] md:h-[440px]"
                />
            </Container>

            <CurvedBand
                heading={content.band.heading}
                text={content.band.text}
                className="mt-[88px] md:mt-[140px]"
            >
                <div className="grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 min-[900px]:grid-cols-4">
                    {content.areas.map((area, i) => (
                        <article
                            key={area.title}
                            className={cn(
                                'flex h-[360px] flex-col items-center justify-center gap-5 rounded-b-[220px] px-7 pt-20 pb-[60px] text-center min-[900px]:h-[440px]',
                                bgTint[area.tint],
                            )}
                            style={{
                                clipPath: multiColumn
                                    ? curveClip(
                                          i,
                                          content.areas.length,
                                          24,
                                          440,
                                          70,
                                      )
                                    : undefined,
                            }}
                        >
                            <span className="flex size-14 items-center justify-center rounded-full bg-white text-green">
                                <Icon name={area.icon} strokeWidth={1.6} />
                            </span>
                            <h3 className="font-serif text-[30px] leading-[1.15]">
                                {area.title}
                            </h3>
                        </article>
                    ))}
                </div>
            </CurvedBand>

            <Container className="pt-[88px] md:pt-[120px]">
                <div className="mx-auto max-w-[860px] text-center">
                    <p className="font-serif text-[clamp(1.875rem,1.75vw+1.25rem,2.5rem)] leading-[1.25]">
                        {content.closing.statement}
                    </p>
                    <p className="mx-auto mt-7 max-w-[680px] text-lg leading-[1.75] text-teal-muted">
                        {content.closing.text}
                    </p>
                </div>
            </Container>

            {settings.emergency_number && (
                <Container className="pt-[88px] md:pt-[120px]">
                    <div className="flex flex-wrap items-center gap-6 rounded-card border border-sand bg-white px-7 py-8 md:px-12 md:py-10">
                        <Icon
                            name="info"
                            size={28}
                            strokeWidth={1.6}
                            className="shrink-0 text-green"
                        />
                        <p className="flex-[1_1_240px] text-[17px] leading-[1.6]">
                            {before}
                            <strong>{settings.emergency_number}</strong>
                            {after}
                        </p>
                    </div>
                </Container>
            )}

            <div aria-hidden="true" className="h-[88px] md:h-[140px]" />
        </SiteLayout>
    );
}
