import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';

const photo = 'uw-pop block w-full rounded-panel object-cover';

export default function Collage() {
    const [ref, inView] = useInView<HTMLDivElement>();

    return (
        <div
            ref={ref}
            className={cn(
                'grid min-w-0 flex-[1_1_440px] grid-cols-2 gap-4 md:gap-5',
                inView && 'is-in',
            )}
        >
            <img
                src="/images/collage-portrait-bw.jpg"
                alt="A smiling woman in a headwrap"
                width={900}
                height={1350}
                loading="lazy"
                className={cn(
                    photo,
                    'h-[300px] bg-sage-pale object-[50%_35%] md:h-[420px]',
                )}
            />
            <div className="flex flex-col gap-4 pt-10 md:gap-5 md:pt-16">
                <img
                    src="/images/collage-selfie.jpg"
                    alt="Three friends smiling in a selfie outdoors"
                    width={1400}
                    height={933}
                    loading="lazy"
                    className={cn(
                        photo,
                        'h-[140px] bg-blush object-[50%_45%] md:h-[220px]',
                    )}
                    style={{ animationDelay: '0.15s' }}
                />
                <img
                    src="/images/collage-women-group.jpg"
                    alt="Women and a young girl smiling together at a community event"
                    width={1400}
                    height={933}
                    loading="lazy"
                    className={cn(
                        photo,
                        'h-[140px] bg-sand object-[45%_40%] md:h-[220px]',
                    )}
                    style={{ animationDelay: '0.3s' }}
                />
            </div>
        </div>
    );
}
