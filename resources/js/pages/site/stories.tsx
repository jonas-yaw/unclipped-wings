import Container from '@/components/site/container';
import PageHeader from '@/components/site/page-header';
import StoryCard from '@/components/site/story-card';
import SiteLayout from '@/layouts/site-layout';
import type { Story } from '@/types/site';

type Props = {
    content: { title: string; share: string; back: string };
    stories: Story[];
};

export default function Stories({ content, stories }: Props) {
    return (
        <SiteLayout
            title={content.title}
            header={
                <PageHeader
                    title={content.title}
                    active="stories"
                    className="pb-10 md:pb-16"
                />
            }
        >
            <Container className="flex flex-col gap-8">
                {stories.map((story) => (
                    <StoryCard
                        key={story.id}
                        story={story}
                        shareLabel={content.share}
                    />
                ))}
            </Container>
            <div aria-hidden="true" className="h-[88px] md:h-[140px]" />
        </SiteLayout>
    );
}
