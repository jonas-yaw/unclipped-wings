import { cn } from '@/lib/utils';
import AccentText from './accent-text';
import Nav from './nav';

type Props = {
    title: string;
    intro?: string;
    active?: string;
    className?: string;
};

export default function PageHeader({ title, intro, active, className }: Props) {
    return (
        <header className="relative overflow-hidden bg-ivory">
            <Nav active={active} />
            <div
                className={cn(
                    'relative mx-auto max-w-[860px] px-6 pt-14 pb-20 text-center md:pt-[88px] md:pb-[120px]',
                    className,
                )}
            >
                <h1 className="font-serif text-[clamp(2.75rem,5vw+1.5rem,5rem)] leading-[1.04] tracking-[-0.02em]">
                    <AccentText text={title} />
                </h1>
                {intro && (
                    <p className="mx-auto mt-7 max-w-[660px] text-[17px] leading-[1.7] text-teal-muted md:text-[19px]">
                        {intro}
                    </p>
                )}
            </div>
        </header>
    );
}
