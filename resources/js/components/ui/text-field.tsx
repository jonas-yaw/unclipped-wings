import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Field, { describedBy, inputClass } from './field';

type Props = Omit<ComponentProps<'input'>, 'id' | 'onChange' | 'value'> & {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    hint?: ReactNode;
    aside?: ReactNode;
};

export default function TextField({
    id,
    label,
    value,
    onChange,
    error,
    hint,
    aside,
    className,
    type = 'text',
    ...props
}: Props) {
    return (
        <Field id={id} label={label} error={error} hint={hint} aside={aside}>
            <input
                id={id}
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={cn(inputClass, 'min-h-12', className)}
                {...describedBy(id, error, hint)}
                {...props}
            />
        </Field>
    );
}
