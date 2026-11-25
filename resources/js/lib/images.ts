import manifest from './image-manifest.json';

type Entry = { width: number; height: number; widths: number[] };

const images = manifest as Record<string, Entry>;

/**
 * Props for a responsive <img>: WebP srcset from `php artisan images:optimise`,
 * plus intrinsic width/height to prevent layout shift. Unknown images (for
 * example admin uploads) get their src only.
 */
export function responsive(src: string, sizes: string) {
    const entry = images[src];

    if (!entry) {
        return { src };
    }

    const name = src
        .split('/')
        .pop()!
        .replace(/\.[a-z]+$/i, '');

    return {
        src,
        srcSet: entry.widths
            .map((w) => `/images/optimised/${name}-${w}.webp ${w}w`)
            .join(', '),
        sizes,
        width: entry.width,
        height: entry.height,
    };
}
