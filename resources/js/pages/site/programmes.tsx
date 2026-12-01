import Container from '@/components/site/container';
import Icon from '@/components/site/icon';
import PageHeader from '@/components/site/page-header';
import ProgrammeCard from '@/components/site/programme-card';
import SiteLayout from '@/layouts/site-layout';
import { responsive } from '@/lib/images';
import { cn } from '@/lib/utils';
import type { Activity, Programme } from '@/types/site';

type Props = {
    content: {
        title: string;
        intro: string;
        golden_wings: {
            title: string;
            paragraphs: string[];
            belief: string;
            images: { src: string; position: string; alt: string }[];
        };
        activities_heading: string;
        closing: string;
    };
    programmes: Programme[];
    activities: Activity[];
};

const chipTints = ['bg-blush', 'bg-sand', 'bg-blue-tint', 'bg-sage-pale'];

export default function Programmes({ content, programmes, activities }: Props) {
    return (
        <SiteLayout
            title={content.title}
            description={content.intro}
            header={
                <PageHeader
                    title={content.title}
                    active="programmes"
                    className="pb-10 md:pb-16"
                />
            }
        >
            <Container>
                <p className="mx-auto mb-14 max-w-[760px] text-center text-[19px] leading-[1.6] md:mb-[72px] md:text-[22px]">
                    {content.intro}
                </p>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-7">
                    {programmes.map((programme) => (
                        <ProgrammeCard
                            key={programme.id}
                            programme={programme}
                        />
                    ))}
                </div>
            </Container>

            <Container className="pt-24 md:pt-[120px]">
                <section className="grid gap-10 rounded-[36px] bg-sand px-6 py-12 md:grid-cols-2 md:gap-16 md:px-14 md:py-16">
                    <div className="flex flex-col gap-6">
                        <span className="flex size-[52px] items-center justify-center rounded-full bg-white text-green">
                            <Icon name="heart" size={22} strokeWidth={1.6} />
                        </span>
                        <h2 className="font-serif text-[38px] leading-[1.1] tracking-[-0.01em] md:text-5xl">
                            {content.golden_wings.title}
                        </h2>
                        <p className="font-serif text-[22px] leading-[1.35] italic md:text-[26px]">
                            {content.golden_wings.belief}
                        </p>
                    </div>
                    <div className="flex flex-col gap-5 text-[17px] leading-[1.75]">
                        {content.golden_wings.paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                        <div className="mt-3 grid grid-cols-2 gap-4">
                            {content.golden_wings.images.map((image) => (
                                <img
                                    key={image.src}
                                    {...responsive(
                                        image.src,
                                        '(min-width: 1240px) 250px, (min-width: 768px) calc(25vw - 60px), calc(50vw - 40px)',
                                    )}
                                    alt={image.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className="aspect-[4/5] w-full rounded-2xl object-cover"
                                    style={{ objectPosition: image.position }}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            </Container>

            <Container className="pt-24 md:pt-[120px]">
                <div className="rounded-[36px] bg-sage-light px-6 py-12 md:px-14 md:py-16">
                    <h2 className="mb-8 font-serif text-[38px] leading-[1.1] tracking-[-0.01em] md:mb-10 md:text-5xl">
                        {content.activities_heading}
                    </h2>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
                        {activities.map((activity, i) => (
                            <article
                                key={activity.id}
                                className="flex gap-5 rounded-3xl bg-white p-6 md:p-8"
                            >
                                <span
                                    className={cn(
                                        'flex size-[52px] shrink-0 items-center justify-center rounded-full text-green',
                                        chipTints[i % chipTints.length],
                                    )}
                                >
                                    <Icon
                                        name={activity.icon}
                                        size={22}
                                        strokeWidth={1.6}
                                    />
                                </span>
                                <div>
                                    <h3 className="text-lg font-semibold">
                                        {activity.title}
                                    </h3>
                                    <p className="mt-2 text-base leading-[1.7] text-teal-muted">
                                        {activity.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <p className="mt-10 font-serif text-[22px] leading-[1.35] italic md:mt-12 md:text-[26px]">
                        {content.closing}
                    </p>
                </div>
            </Container>
            <div aria-hidden="true" className="h-[88px] md:h-[140px]" />
        </SiteLayout>
    );
}
