import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
    id: string;
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    error?: string;
    hint?: ReactNode;
};

export default function ToggleField({
    id,
    label,
    checked,
    onChange,
    error,
    hint,
}: Props) {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-3">
                <button
                    id={id}
                    type="button"
                    role="switch"
                    aria-checked={checked}
                    aria-describedby={
                        [hint && `${id}-hint`, error && `${id}-error`]
                            .filter(Boolean)
                            .join(' ') || undefined
                    }
                    onClick={() => onChange(!checked)}
                    className="-my-2 inline-flex min-h-11 shrink-0 items-center rounded-full"
                >
                    <span
                        aria-hidden="true"
                        className={cn(
                            'relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ease-brand',
                            checked ? 'bg-green' : 'bg-field-border',
                        )}
                    >
                        <span
                            className={cn(
                                'absolute left-1 size-5 rounded-full bg-white transition-transform duration-200 ease-brand',
                                checked && 'translate-x-5',
                            )}
                        />
                    </span>
                </button>
                <label htmlFor={id} className="text-sm font-medium">
                    {label}
                </label>
            </div>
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
