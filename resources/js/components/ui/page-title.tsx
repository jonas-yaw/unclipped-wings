import type { ReactNode } from 'react';

export default function PageTitle({
    title,
    actions,
}: {
    title: string;
    actions?: ReactNode;
}) {
    return (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-serif text-[34px] leading-tight md:text-[40px]">
                {title}
            </h1>
            {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
    );
}
