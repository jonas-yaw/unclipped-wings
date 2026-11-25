import type { ReactNode } from 'react';
import Icon from '@/components/site/icon';
import { cn } from '@/lib/utils';
import Field, { describedBy, inputClass } from './field';

type Props = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    error?: string;
    hint?: ReactNode;
};

export default function SelectField({
    id,
    label,
    value,
    onChange,
    options,
    error,
    hint,
}: Props) {
    return (
        <Field id={id} label={label} error={error} hint={hint}>
            <div className="relative max-w-xs">
                <select
                    id={id}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={cn(inputClass, 'min-h-12 appearance-none pr-10')}
                    {...describedBy(id, error, hint)}
                >
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <Icon
                    name="chevron-down"
                    size={18}
                    className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-teal-muted"
                />
            </div>
        </Field>
    );
}
