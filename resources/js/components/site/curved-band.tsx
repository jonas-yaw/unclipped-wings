import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
    heading: string;
    text: string;
    className?: string;
    children: ReactNode;
};

export default function CurvedBand({
    heading,
    text,
    className,
    children,
}: Props) {
    return (
        <section
            className={cn(
                'relative bg-sage-light px-6 pt-[120px] pb-[110px] md:pt-40 md:pb-[170px]',
                className,
            )}
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 1440 90"
                preserveAspectRatio="none"
                className="absolute -top-px left-0 block h-[60px] w-full md:h-[90px]"
            >
                <path
                    d="M0 0 H1440 C1080 90 360 90 0 0 Z"
                    className="fill-ivory"
                />
            </svg>
            <svg
                aria-hidden="true"
                viewBox="0 0 1440 48"
                preserveAspectRatio="none"
                className="absolute -bottom-px left-0 block h-8 w-full md:h-12"
            >
                <path d="M0 48 Q720 -48 1440 48 Z" className="fill-ivory" />
            </svg>
            <div className="relative mx-auto max-w-content">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-x-[72px] gap-y-6 md:mb-14">
                    <h2 className="flex-[1_1_420px] font-serif text-[clamp(2.25rem,3vw+1.25rem,3.5rem)] leading-[1.06] tracking-[-0.015em]">
                        {heading}
                    </h2>
                    <p className="max-w-[520px] flex-[1_1_420px] text-[17px] leading-[1.75] text-teal-muted">
                        {text}
                    </p>
                </div>
                {children}
            </div>
        </section>
    );
}
