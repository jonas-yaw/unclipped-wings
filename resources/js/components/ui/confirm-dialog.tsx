import { useEffect, useRef } from 'react';
import Button from './button';

type Props = {
    open: boolean;
    title: string;
    description?: string;
    confirmLabel: string;
    cancelLabel?: string;
    processing?: boolean;
    onConfirm: () => void;
    onClose: () => void;
};

/**
 * Native <dialog> opened with showModal(): the rest of the page becomes
 * inert, focus stays inside, Escape closes it and focus returns to the
 * element that opened it.
 */
export default function ConfirmDialog({
    open,
    title,
    description,
    confirmLabel,
    cancelLabel = 'Cancel',
    processing,
    onConfirm,
    onClose,
}: Props) {
    const ref = useRef<HTMLDialogElement>(null);
    const cancelRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const dialog = ref.current;

        if (!dialog) {
            return;
        }

        if (open && !dialog.open) {
            dialog.showModal();
            cancelRef.current?.focus();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(e) => e.target === ref.current && onClose()}
            aria-labelledby="confirm-title"
            aria-describedby={description ? 'confirm-description' : undefined}
            className="m-auto w-[min(440px,calc(100%-2rem))] rounded-2xl bg-white p-0 text-teal shadow-soft backdrop:bg-teal/40"
        >
            <div className="p-7">
                <h2 id="confirm-title" className="font-serif text-2xl leading-tight">
                    {title}
                </h2>
                {description && (
                    <p
                        id="confirm-description"
                        className="mt-3 text-[15px] leading-[1.6] text-teal-muted"
                    >
                        {description}
                    </p>
                )}
                <div className="mt-7 flex flex-wrap justify-end gap-3">
                    <button
                        ref={cancelRef}
                        type="button"
                        onClick={onClose}
                        className="inline-flex min-h-11 items-center rounded-full border border-field-border bg-white px-5 text-[15px] font-medium hover:bg-sage-light"
                    >
                        {cancelLabel}
                    </button>
                    <Button
                        variant="danger"
                        onClick={onConfirm}
                        disabled={processing}
                    >
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </dialog>
    );
}
