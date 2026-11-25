import type { Programme } from '@/types/site';

export default function ProgrammeCard({ programme }: { programme: Programme }) {
    return (
        <article className="uw-pcard" tabIndex={0}>
            {programme.image_url && (
                <img
                    src={programme.image_url}
                    alt=""
                    width={800}
                    height={864}
                    loading="lazy"
                    style={{ objectPosition: programme.image_position }}
                />
            )}
            <div className="uw-panel">
                <h2 className="font-serif text-[26px] leading-[1.15] md:text-[28px]">
                    {programme.title}
                </h2>
                <p className="mt-3.5 text-base leading-[1.7] text-teal-muted">
                    {programme.description}
                </p>
            </div>
        </article>
    );
}
