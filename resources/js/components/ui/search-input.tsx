import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/site/icon';

type Props = {
    value: string;
    label: string;
    url: string;
    /** Other query values to keep, e.g. an active filter. */
    params?: Record<string, string>;
};

export default function SearchInput({ value, label, url, params }: Props) {
    const [query, setQuery] = useState(value);
    const first = useRef(true);
    const paramsKey = JSON.stringify(params ?? {});

    useEffect(() => {
        if (first.current) {
            first.current = false;

            return;
        }

        const timer = window.setTimeout(() => {
            router.get(
                url,
                {
                    ...(JSON.parse(paramsKey) as Record<string, string>),
                    ...(query ? { search: query } : {}),
                },
                { preserveState: true, preserveScroll: true, replace: true },
            );
        }, 300);

        return () => window.clearTimeout(timer);
    }, [query, url, paramsKey]);

    return (
        <div className="relative w-full max-w-xs">
            <label htmlFor="search" className="sr-only">
                {label}
            </label>
            <Icon
                name="search"
                size={18}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-teal-muted"
            />
            <input
                id="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={label}
                className="block min-h-11 w-full rounded-full border border-field-border bg-white pr-4 pl-10 text-[15px] text-teal placeholder:text-placeholder focus:border-green focus:outline-2 focus:outline-offset-1 focus:outline-green"
            />
        </div>
    );
}
