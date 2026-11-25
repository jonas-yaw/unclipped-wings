/**
 * After a failed submit, move focus to the first field with an error so
 * screen readers announce it (fields link their error via aria-describedby).
 */
export function focusFirstError(errors: Record<string, string | undefined>) {
    requestAnimationFrame(() => {
        const field = Object.keys(errors)
            .map((key) => document.getElementById(key))
            .filter((el): el is HTMLElement => el !== null)
            .sort((a, b) =>
                a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
                    ? -1
                    : 1,
            )[0];

        field?.focus();
    });
}
