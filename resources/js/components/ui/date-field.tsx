import type { ReactNode } from 'react';
import TextField from './text-field';

type Props = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    hint?: ReactNode;
    withTime?: boolean;
    disabled?: boolean;
};

export default function DateField({ withTime = true, ...props }: Props) {
    return (
        <TextField
            type={withTime ? 'datetime-local' : 'date'}
            className="max-w-xs"
            {...props}
        />
    );
}
