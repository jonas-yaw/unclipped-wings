/**
 * Port of curve() from design-reference/Focus.dc.html.
 *
 * Returns a clip-path polygon for card `index` of `count` in a row, so the
 * tops of the cards together follow the curved band (dipping lowest in the
 * middle). Percentages are relative to each card, assuming the row is the
 * full content width.
 */
export function curveClip(
    index: number,
    count: number,
    gap: number,
    height: number,
    topDepth: number,
    bottomDepth = 0,
    rowWidth = 1240,
): string {
    const w = (rowWidth - (count - 1) * gap) / count;
    const x0 = (index * (w + gap)) / rowWidth;
    const x1 = x0 + w / rowWidth;
    const f = (x: number) => 1 - Math.pow(2 * x - 1, 2);
    const points: string[] = [];

    for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        const x = x0 + t * (x1 - x0);
        points.push(
            `${(t * 100).toFixed(2)}% ${(((topDepth * f(x)) / height) * 100).toFixed(2)}%`,
        );
    }

    for (let k = 12; k >= 0; k--) {
        const t = k / 12;
        const x = x0 + t * (x1 - x0);
        points.push(
            `${(t * 100).toFixed(2)}% ${(((height - bottomDepth * f(x)) / height) * 100).toFixed(2)}%`,
        );
    }

    return `polygon(${points.join(', ')})`;
}
