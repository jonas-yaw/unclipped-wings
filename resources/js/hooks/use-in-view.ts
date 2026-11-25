import { useEffect, useRef, useState } from 'react';

/** True once the element has been at least 20% visible. Fires once. */
export function useInView<T extends Element>() {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;

        if (!el || inView) {
            return;
        }

        if (typeof IntersectionObserver === 'undefined') {
            const frame = requestAnimationFrame(() => setInView(true));

            return () => cancelAnimationFrame(frame);
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 },
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, [inView]);

    return [ref, inView] as const;
}
