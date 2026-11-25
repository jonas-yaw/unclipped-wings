import { useId } from 'react';
import { responsive } from '@/lib/images';

const pills = [
    { x: 0.17, y: 0.11, width: 0.64, from: 'a', delay: '0.15s' },
    { x: -0.05, y: 0.31, width: 1.04, from: 'b', delay: '0.3s' },
    { x: 0.01, y: 0.51, width: 1.04, from: 'a', delay: '0.45s' },
    { x: 0.19, y: 0.71, width: 0.64, from: 'b', delay: '0.6s' },
];

export default function HeroPills({ src, alt }: { src: string; alt: string }) {
    const id = useId().replace(/:/g, '');

    return (
        <div className="relative aspect-square w-full">
            <svg aria-hidden="true" width="0" height="0" className="absolute">
                {pills.map((p, i) => (
                    <clipPath
                        key={i}
                        id={`${id}-pill-${i}`}
                        clipPathUnits="objectBoundingBox"
                    >
                        <rect
                            x={p.x}
                            y={p.y}
                            width={p.width}
                            height={0.18}
                            rx={0.09}
                            transform="rotate(-48 0.5 0.5)"
                        />
                    </clipPath>
                ))}
            </svg>
            {pills.map((p, i) => (
                <img
                    key={i}
                    {...responsive(
                        src,
                        '(min-width: 900px) 560px, calc(100vw - 48px)',
                    )}
                    alt={i === 0 ? alt : ''}
                    aria-hidden={i === 0 ? undefined : true}
                    width={1200}
                    height={1200}
                    fetchPriority={i === 0 ? 'high' : undefined}
                    className={`uw-slice uw-slice-${p.from} absolute inset-0 block size-full bg-[#9FB3C3] object-cover`}
                    style={{
                        clipPath: `url(#${id}-pill-${i})`,
                        animationDelay: p.delay,
                    }}
                />
            ))}
        </div>
    );
}
