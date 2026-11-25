import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { Story } from '@/types/site';
import Icon from './icon';
import { storyTints } from './story-preview-card';

type Props = {
    story: Story;
    shareLabel?: string;
    headingLevel?: 'h1' | 'h2';
    className?: string;
};

export default function StoryCard({
    story,
    shareLabel,
    headingLevel: Heading = 'h2',
    className,
}: Props) {
    return (
        <article
            id={story.slug}
            className={cn(
                'flex scroll-mt-8 flex-wrap gap-x-[72px] gap-y-8 rounded-[36px] px-7 py-12 md:px-14 md:py-16',
                storyTints[story.tint],
                className,
            )}
        >
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
                <Icon name="quote" size={40} className="text-green" />
                <Heading className="font-serif text-[30px] leading-[1.15] md:text-4xl">
                    {story.title}
                </Heading>
                <p className="text-sm text-teal-muted italic">
                    {story.privacy_note}
                </p>
                {shareLabel && (
                    <Link
                        href={`/stories/${story.slug}`}
                        className="-ml-1 inline-flex min-h-11 items-center gap-2 self-start px-1 text-[15px] font-semibold text-green-dark hover:text-teal"
                    >
                        {shareLabel}
                        <span className="sr-only">: {story.title}</span>
                        <Icon name="arrow-right" size={16} strokeWidth={2} />
                    </Link>
                )}
            </div>
            <div className="flex min-w-0 flex-[1.6_1_440px] flex-col gap-[18px] text-[17px] leading-[1.75]">
                {story.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                ))}
            </div>
        </article>
    );
}
