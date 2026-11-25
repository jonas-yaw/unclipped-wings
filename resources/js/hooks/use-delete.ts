import { router } from '@inertiajs/react';
import { useState } from 'react';

/** State for a "delete this?" confirm dialog on an index page. */
export function useDelete<T>(url: (item: T) => string) {
    const [item, setItem] = useState<T | null>(null);
    const [processing, setProcessing] = useState(false);

    const confirm = () => {
        if (item === null) {
            return;
        }

        router.delete(url(item), {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onFinish: () => {
                setProcessing(false);
                setItem(null);
            },
        });
    };

    return {
        item,
        processing,
        ask: (next: T) => setItem(next),
        cancel: () => setItem(null),
        confirm,
    };
}
