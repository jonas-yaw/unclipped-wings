import { Link } from '@inertiajs/react';
import Button from '@/components/site/button';
import Collage from '@/components/site/collage';
import Container from '@/components/site/container';
import FocusCard from '@/components/site/focus-card';
import type { FocusCardData } from '@/components/site/focus-card';
import Hero from '@/components/site/hero';
import StoryPreviewCard from '@/components/site/story-preview-card';
import type { StoryPreview } from '@/components/site/story-preview-card';
import { useInView } from '@/hooks/use-in-view';
import SiteLayout from '@/layouts/site-layout';
import { cn } from '@/lib/utils';

type CopyLink = { label: string; href: string };

type Props = {
    content: {
        hero: {
            heading: string;
            text: string;
            primary: CopyLink;
            secondary: CopyLink;
        };
        focus: { heading: string };
        mission: { heading: string; text: string; button: CopyLink };
        stories: { heading: string; view_all: string; read_more: string };
    };
    focusCards: FocusCardData[];
    stories: StoryPreview[];
};

const h2 =
    'font-serif text-[clamp(2.125rem,2.5vw+1.25rem,3rem)] leading-[1.1] tracking-[-0.01em]';

export default function Home({ content, focusCards, stories }: Props) {
    const { hero, focus, mission } = content;
    const [focusRef, focusIn] = useInView<HTMLDivElement>();

    return (
        <SiteLayout
            title="Unclipped Wings — Every individual deserves to be heard"
            description={hero.text}
            header={<Hero {...hero} />}
        >
            <Container className="pt-20 md:pt-[120px]">
                <h2 className={cn(h2, 'mb-10 md:mb-12')}>{focus.heading}</h2>
                <div
                    ref={focusRef}
                    className={cn(
                        'grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6',
                        focusIn && 'is-in',
                    )}
                >
                    {focusCards.map((card, i) => (
                        <FocusCard
                            key={card.title}
                            card={card}
                            delay={`${i * 0.12}s`}
                        />
                    ))}
                </div>
            </Container>

            <Container className="flex flex-wrap items-center gap-14 pt-[88px] md:gap-[72px] md:pt-[140px]">
                <Collage />
                <div className="min-w-0 flex-[1_1_440px]">
                    <h2 className={h2}>{mission.heading}</h2>
                    <p className="mt-7 max-w-[520px] text-lg leading-[1.7] text-teal-muted">
                        {mission.text}
                    </p>
                    <Button
                        href={mission.button.href}
                        variant="outline"
                        className="mt-9 min-h-[52px] px-7 font-medium"
                    >
                        {mission.button.label}
                    </Button>
                </div>
            </Container>

            {stories.length > 0 && (
                <Container className="pt-[88px] md:pt-[140px]">
                    <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 md:mb-12">
                        <h2 className={h2}>{content.stories.heading}</h2>
                        <Link
                            href="/stories"
                            className="text-[15px] font-medium text-green hover:text-teal"
                        >
                            {content.stories.view_all}
                        </Link>
                    </div>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8">
                        {stories.map((story) => (
                            <StoryPreviewCard
                                key={story.slug}
                                story={story}
                                linkLabel={content.stories.read_more}
                            />
                        ))}
                    </div>
                </Container>
            )}

            <div aria-hidden="true" className="h-[88px] md:h-[140px]" />
        </SiteLayout>
    );
}
