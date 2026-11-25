import type { ReactNode } from 'react';

export const inputClass =
    'block w-full rounded-xl border border-field-border bg-white px-4 text-[15px] text-teal placeholder:text-placeholder focus:border-green focus:outline-2 focus:outline-offset-1 focus:outline-green aria-invalid:border-danger';

/** aria props linking an input to its hint and error. */
export function describedBy(id: string, error?: string, hint?: ReactNode) {
    const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
        .filter(Boolean)
        .join(' ');

    return {
        'aria-invalid': error ? true : undefined,
        'aria-describedby': ids || undefined,
    };
}

type Props = {
    id: string;
    label: string;
    error?: string;
    hint?: ReactNode;
    aside?: ReactNode;
    children: ReactNode;
};

export default function Field({ id, label, error, hint, aside, children }: Props) {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={id} className="text-sm font-medium">
                    {label}
                </label>
                {aside}
            </div>
            {children}
            {hint && (
                <p id={`${id}-hint`} className="text-sm text-teal-muted">
                    {hint}
                </p>
            )}
            {error && (
                <p id={`${id}-error`} className="text-sm text-danger">
                    {error}
                </p>
            )}
        </div>
    );
}
