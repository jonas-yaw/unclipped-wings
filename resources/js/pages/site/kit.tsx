import Button from '@/components/site/button';
import Container from '@/components/site/container';
import Icon from '@/components/site/icon';
import type { IconName } from '@/components/site/icon';
import Nav from '@/components/site/nav';
import PageHeader from '@/components/site/page-header';
import SiteLayout from '@/layouts/site-layout';

const icons: IconName[] = [
    'heart',
    'people',
    'home',
    'leaf',
    'shield',
    'megaphone',
    'chat',
    'gift',
    'phone',
    'mail',
    'pin',
    'arrow-right',
    'arrow-up-right',
    'info',
    'quote',
    'instagram',
    'facebook',
];

// Temporary review page for shared components (local only). Remove in phase 08.
export default function Kit() {
    return (
        <SiteLayout
            title="Kit"
            header={
                <PageHeader
                    title="Our focus"
                    intro="A community initiative supporting individuals navigating postpartum transitions, emotional challenges, family difficulties, isolation and other significant life circumstances."
                    active="focus"
                />
            }
        >
            <Container className="flex flex-col gap-16 py-20">
                <section className="flex flex-col gap-4">
                    <h2 className="font-serif text-3xl">Nav (home active)</h2>
                    <div className="rounded-card border border-sand">
                        <Nav active="home" />
                    </div>
                </section>

                <section className="flex flex-col gap-4">
                    <h2 className="font-serif text-3xl">Buttons</h2>
                    <div className="flex flex-wrap items-center gap-4">
                        <Button href="/contact">Talk to us</Button>
                        <Button href="/about" variant="outline">
                            About us
                        </Button>
                        <Button href="/contact" variant="dark">
                            Talk to us
                        </Button>
                        <Button>Button element</Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 rounded-card bg-teal p-8">
                        <Button href="/contact" variant="light-on-dark">
                            Contact us
                        </Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 rounded-card bg-green p-8">
                        <Button href="/contact" variant="light-on-band">
                            Contact us
                        </Button>
                    </div>
                </section>

                <section className="flex flex-col gap-4">
                    <h2 className="font-serif text-3xl">Icons</h2>
                    <div className="flex flex-wrap gap-6 text-green">
                        {icons.map((name) => (
                            <span
                                key={name}
                                className="flex w-24 flex-col items-center gap-2 text-xs text-teal-muted"
                            >
                                <Icon name={name} className="text-green" />
                                {name}
                            </span>
                        ))}
                    </div>
                </section>
            </Container>
        </SiteLayout>
    );
}
