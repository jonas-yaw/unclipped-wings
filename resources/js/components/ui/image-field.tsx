import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Field, { describedBy } from './field';

type Props = {
    id: string;
    label: string;
    /** The saved image, shown until a new file is chosen. */
    currentUrl?: string | null;
    onChange: (file: File | null) => void;
    accept?: string;
    previewClassName?: string;
    previewStyle?: CSSProperties;
    error?: string;
    hint?: ReactNode;
};

export default function ImageField({
    id,
    label,
    currentUrl,
    onChange,
    accept = 'image/jpeg,image/png,image/webp',
    previewClassName,
    previewStyle,
    error,
    hint,
}: Props) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [objectUrl, setObjectUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!file) {
            setObjectUrl(null);

            return;
        }

        const url = URL.createObjectURL(file);
        setObjectUrl(url);

        return () => URL.revokeObjectURL(url);
    }, [file]);

    const choose = (next: File | null) => {
        setFile(next);
        onChange(next);
    };

    const preview = objectUrl ?? currentUrl;

    return (
        <Field id={id} label={label} error={error} hint={hint}>
            <div className="flex flex-col gap-3">
                {preview && (
                    <img
                        src={preview}
                        alt=""
                        className={cn(
                            'w-full rounded-2xl bg-blush object-cover',
                            previewClassName,
                        )}
                        style={previewStyle}
                    />
                )}
                <div className="flex flex-wrap items-center gap-3">
                    <input
                        ref={inputRef}
                        id={id}
                        type="file"
                        accept={accept}
                        onChange={(e) => choose(e.target.files?.[0] ?? null)}
                        className="block min-w-0 flex-1 text-sm text-teal-muted file:mr-4 file:inline-flex file:min-h-11 file:cursor-pointer file:rounded-full file:border file:border-field-border file:bg-white file:px-5 file:text-[15px] file:font-medium file:text-teal hover:file:bg-sage-light"
                        {...describedBy(id, error, hint)}
                    />
                    {file && (
                        <button
                            type="button"
                            onClick={() => {
                                if (inputRef.current) {
                                    inputRef.current.value = '';
                                }

                                choose(null);
                            }}
                            className="inline-flex min-h-11 items-center text-sm font-medium text-teal underline underline-offset-4 hover:text-green"
                        >
                            Remove
                        </button>
                    )}
                </div>
            </div>
        </Field>
    );
}
