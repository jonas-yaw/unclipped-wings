import { Link } from '@inertiajs/react';
import { responsive } from '@/lib/images';
import Icon from './icon';
import type { IconName } from './icon';

export type FocusCardData = {
    title: string;
    href: string;
    tint: string;
    image: string;
    position: string;
    icon: IconName;
};

const tints: Record<string, string> = {
    blush: 'bg-blush',
    'blue-tint': 'bg-blue-tint',
    'sage-pale': 'bg-sage-pale',
    sand: 'bg-sand',
};

const mask =
    'linear-gradient(180deg, transparent 0px, rgba(0,0,0,0.35) 30px, rgba(0,0,0,0.8) 65px, #000 100px)';

export default function FocusCard({
    card,
    delay,
}: {
    card: FocusCardData;
    delay: string;
}) {
    return (
        <Link
            href={card.href}
            className={`uw-card relative flex h-80 flex-col items-center justify-between gap-6 overflow-hidden rounded-[28px_28px_999px_999px] px-6 pt-10 pb-8 text-teal no-underline ${tints[card.tint] ?? 'bg-sage-light'}`}
            style={{ animationDelay: delay }}
        >
            <img
                {...responsive(
                    card.image,
                    '(min-width: 768px) 300px, calc(100vw - 48px)',
                )}
                alt=""
                loading="lazy"
                className="absolute top-[120px] left-0 h-[calc(100%-120px)] w-full object-cover"
                style={{
                    objectPosition: card.position,
                    maskImage: mask,
                    WebkitMaskImage: mask,
                }}
            />
            <span className="relative flex flex-col items-center gap-5">
                <span className="flex size-14 items-center justify-center rounded-full bg-white text-green">
                    <Icon name={card.icon} strokeWidth={1.6} />
                </span>
                <span className="font-serif text-[28px] leading-[1.15]">
                    {card.title}
                </span>
            </span>
            <span className="relative flex size-12 items-center justify-center rounded-full bg-white text-teal">
                <Icon name="arrow-right" size={18} strokeWidth={1.8} />
            </span>
        </Link>
    );
}
