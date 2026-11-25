import Nav from './nav';

type Props = {
    title: string;
    intro?: string;
    active?: string;
};

export default function PageHeader({ title, intro, active }: Props) {
    return (
        <header className="relative overflow-hidden bg-ivory">
            <Nav active={active} />
            <div className="relative mx-auto max-w-[860px] px-6 pt-14 pb-20 text-center md:pt-[88px] md:pb-[120px]">
                <h1 className="font-serif text-[clamp(2.75rem,5vw+1.5rem,5rem)] leading-[1.04] tracking-[-0.02em]">
                    {title}
                </h1>
                {intro && (
                    <p className="mx-auto mt-7 max-w-[660px] text-[17px] leading-[1.7] text-teal-muted md:text-[19px]">
                        {intro}
                    </p>
                )}
            </div>
        </header>
    );
}
