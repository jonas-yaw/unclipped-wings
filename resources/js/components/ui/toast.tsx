import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Icon from '@/components/site/icon';
import { cn } from '@/lib/utils';

type ToastState = { kind: 'success' | 'error'; message: string; key: number };

/** Shows the Laravel flash `success` / `error` message after each visit. */
export default function Toast() {
    const { flash } = usePage().props;
    const [toast, setToast] = useState<ToastState | null>(null);

    useEffect(() => {
        const message =
            typeof flash.error === 'string'
                ? { kind: 'error' as const, message: flash.error }
                : typeof flash.success === 'string'
                  ? { kind: 'success' as const, message: flash.success }
                  : null;

        if (!message) {
            return;
        }

        const frame = requestAnimationFrame(() =>
            setToast({ ...message, key: Date.now() }),
        );

        return () => cancelAnimationFrame(frame);
    }, [flash]);

    useEffect(() => {
        if (!toast || toast.kind === 'error') {
            return;
        }

        const timer = window.setTimeout(() => setToast(null), 4000);

        return () => window.clearTimeout(timer);
    }, [toast]);

    return (
        <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed right-4 bottom-4 z-50 flex max-w-[calc(100%-2rem)] justify-end md:right-8 md:bottom-8"
        >
            {toast && (
                <div
                    key={toast.key}
                    className={cn(
                        'pointer-events-auto flex items-center gap-3 rounded-2xl py-3 pr-2 pl-4 text-[15px] shadow-soft',
                        toast.kind === 'success'
                            ? 'bg-teal text-white'
                            : 'bg-danger text-white',
                    )}
                >
                    <Icon
                        name={toast.kind === 'success' ? 'check' : 'info'}
                        size={18}
                    />
                    <span>{toast.message}</span>
                    <button
                        type="button"
                        onClick={() => setToast(null)}
                        className="flex size-9 items-center justify-center rounded-full hover:bg-white/15"
                    >
                        <Icon name="close" size={16} />
                        <span className="sr-only">Dismiss</span>
                    </button>
                </div>
            )}
        </div>
    );
}
