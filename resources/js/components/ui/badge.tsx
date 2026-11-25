import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const tones = {
    green: 'bg-sage-light text-green',
    blue: 'bg-blue-tint text-teal',
    neutral: 'bg-sand/60 text-teal',
    teal: 'bg-teal text-white',
};

export default function Badge({
    tone = 'neutral',
    children,
    className,
}: {
    tone?: keyof typeof tones;
    children: ReactNode;
    className?: string;
}) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                tones[tone],
                className,
            )}
        >
            {children}
        </span>
    );
}
