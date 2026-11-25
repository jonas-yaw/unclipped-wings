import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Field, { describedBy, inputClass } from './field';

type Props = Omit<ComponentProps<'textarea'>, 'id' | 'onChange' | 'value'> & {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    hint?: ReactNode;
    /** Shows a live "n / max" counter. */
    counter?: boolean;
};

export default function TextareaField({
    id,
    label,
    value,
    onChange,
    error,
    hint,
    counter,
    maxLength,
    className,
    ...props
}: Props) {
    const aside =
        counter && maxLength ? (
            <span
                className={cn(
                    'text-sm tabular-nums',
                    value.length > maxLength ? 'text-danger' : 'text-teal-muted',
                )}
                aria-live="polite"
            >
                {value.length} / {maxLength}
            </span>
        ) : undefined;

    return (
        <Field id={id} label={label} error={error} hint={hint} aside={aside}>
            <textarea
                id={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                maxLength={maxLength}
                className={cn(inputClass, 'min-h-28 resize-y py-3 leading-[1.7]', className)}
                {...describedBy(id, error, hint)}
                {...props}
            />
        </Field>
    );
}
