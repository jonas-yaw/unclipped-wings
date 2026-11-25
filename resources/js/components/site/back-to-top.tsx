import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import Icon from './icon';

export default function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const footer = document.querySelector('footer');

        if (!footer) {
            return;
        }

        const observer = new IntersectionObserver(([entry]) =>
            setVisible(entry.isIntersecting),
        );
        observer.observe(footer);

        return () => observer.disconnect();
    }, []);

    const scrollUp = () => {
        const reduce = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };

    return (
        <button
            type="button"
            onClick={scrollUp}
            aria-label="Back to top"
            className={cn(
                'fixed right-5 bottom-5 z-40 flex size-[52px] items-center justify-center rounded-full bg-white text-teal shadow-[0_8px_24px_rgba(6,64,84,0.18)] transition-[opacity,transform,visibility] duration-300 hover:bg-ivory md:right-8 md:bottom-8',
                visible
                    ? 'visible translate-y-0 opacity-100'
                    : 'invisible translate-y-3 opacity-0',
            )}
        >
            <Icon name="arrow-up" size={20} strokeWidth={2} />
        </button>
    );
}
