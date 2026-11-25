import { Link } from '@inertiajs/react';
import Icon from './icon';

export type StoryPreview = {
    title: string;
    slug: string;
    excerpt: string;
    tint: 'blush' | 'sage' | 'sand' | 'blue';
};

export const storyTints: Record<StoryPreview['tint'], string> = {
    blush: 'bg-blush',
    sage: 'bg-sage-pale',
    sand: 'bg-sand',
    blue: 'bg-blue-tint',
};

export default function StoryPreviewCard({
    story,
    linkLabel,
}: {
    story: StoryPreview;
    linkLabel: string;
}) {
    return (
        <Link
            href={`/stories#${story.slug}`}
            className={`flex flex-col gap-5 rounded-card px-8 py-10 text-teal no-underline md:px-9 ${storyTints[story.tint]}`}
        >
            <Icon name="quote" size={27} className="text-green" />
            <span className="font-serif text-[26px] leading-[1.2] md:text-[28px]">
                {story.title}
            </span>
            <span className="grow text-base leading-[1.7]">
                {story.excerpt}
            </span>
            <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-green-dark">
                {linkLabel}
                <Icon name="arrow-right" size={16} strokeWidth={2} />
            </span>
        </Link>
    );
}
