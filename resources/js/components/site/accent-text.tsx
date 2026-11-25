import { Fragment } from 'react';
import type { ReactNode } from 'react';

/** Renders copy where *words* are the italic green accent. */
export default function AccentText({
    text,
    afterAccent,
}: {
    text: string;
    afterAccent?: ReactNode;
}) {
    return text.split(/\*([^*]+)\*/).map((part, i) =>
        i % 2 === 1 ? (
            <Fragment key={i}>
                <span className="text-green italic">{part}</span>
                {afterAccent}
            </Fragment>
        ) : (
            <Fragment key={i}>{part}</Fragment>
        ),
    );
}
