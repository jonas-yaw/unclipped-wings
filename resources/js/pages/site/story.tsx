import { Link } from '@inertiajs/react';
import Icon from '@/components/site/icon';
import Nav from '@/components/site/nav';
import StoryCard from '@/components/site/story-card';
import SiteLayout from '@/layouts/site-layout';
import type { Story as StoryType } from '@/types/site';

type Props = {
    content: { title: string; share: string; back: string };
    story: StoryType;
};

export default function Story({ content, story }: Props) {
    return (
        <SiteLayout
            title={story.title}
            description={story.excerpt}
            type="article"
            header={
                <header className="bg-ivory">
                    <Nav active="stories" />
                </header>
            }
        >
            <div className="mx-auto max-w-[908px] px-6 pt-10 md:pt-16">
                <Link
                    href="/stories"
                    className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 text-[15px] font-semibold text-green-dark hover:text-teal"
                >
                    <Icon name="arrow-left" size={16} strokeWidth={2} />
                    {content.back}
                </Link>
                <StoryCard story={story} headingLevel="h1" className="mt-6" />
            </div>
            <div aria-hidden="true" className="h-[88px] md:h-[140px]" />
        </SiteLayout>
    );
}
