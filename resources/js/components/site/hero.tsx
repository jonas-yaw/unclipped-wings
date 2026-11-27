import AccentText from './accent-text';
import Button from './button';
import HeroPills from './hero-pills';
import Nav from './nav';

type Props = {
    heading: string;
    text: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
};

const dot = 'absolute rounded-full';

export default function Hero({ heading, text, primary, secondary }: Props) {
    return (
        <header className="relative overflow-hidden bg-ivory pb-20 md:pb-28">
            <svg
                aria-hidden="true"
                viewBox="0 0 410 440"
                className="absolute top-10 -left-[90px] h-auto w-[480px] md:w-[720px]"
            >
                <path
                    className="fill-sage-tint"
                    fillOpacity="0.75"
                    d="M110 20 L160 10 L200 15 L250 40 L300 35 L320 40 L340 90 L365 150 L390 175 L402 185 L395 202 L360 250 L340 290 L335 330 L320 360 L290 410 L230 432 L214 420 L200 370 L195 320 L185 270 L175 232 L150 216 L110 214 L80 210 L50 196 L22 142 L15 110 L40 80 L70 50 Z"
                />
                <ellipse
                    cx="376"
                    cy="340"
                    rx="10"
                    ry="26"
                    transform="rotate(18 376 340)"
                    className="fill-sage-tint"
                    fillOpacity="0.75"
                />
                <circle cx="98" cy="204" r="5" className="fill-green" />
                <circle
                    cx="98"
                    cy="204"
                    r="12"
                    fill="none"
                    className="stroke-green"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                />
            </svg>
            <span
                aria-hidden="true"
                className={`${dot} top-[230px] left-[2.5%] hidden size-[18px] bg-honey md:block`}
            />
            <span
                aria-hidden="true"
                className={`${dot} top-[150px] left-[44%] hidden size-3 bg-sage md:block`}
            />
            <span
                aria-hidden="true"
                className={`${dot} bottom-[140px] left-[40%] hidden size-3 bg-dusty-blue md:block`}
            />
            <span
                aria-hidden="true"
                className={`${dot} top-[260px] -right-14 hidden h-[200px] w-28 bg-sage md:block`}
            />

            <div className="relative">
                <Nav />
            </div>

            <div className="relative mx-auto flex max-w-content flex-wrap items-center gap-14 px-6 pt-10 md:pt-16">
                <div className="min-w-0 flex-[1_1_420px]">
                    <h1 className="font-serif text-[clamp(2.75rem,4.5vw+1.25rem,4.75rem)] leading-[1.06] tracking-[-0.02em]">
                        <AccentText
                            text={heading}
                            afterAccent={
                                <svg
                                    aria-hidden="true"
                                    width="28"
                                    height="28"
                                    viewBox="0 0 24 24"
                                    className="ml-1 inline-block size-[0.37em] fill-teal align-top"
                                >
                                    <path d="M12 2c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" />
                                </svg>
                            }
                        />
                    </h1>
                    <p className="mt-7 max-w-[460px] text-lg leading-[1.7] text-teal-muted">
                        {text}
                    </p>
                    <div className="mt-10 flex flex-wrap gap-4">
                        <Button
                            href={primary.href}
                            className="min-h-[52px] px-7"
                        >
                            {primary.label}
                        </Button>
                        {/* <Button
                            href={secondary.href}
                            variant="outline"
                            className="min-h-[52px] px-7 font-medium"
                        >
                            {secondary.label}
                        </Button> */}
                    </div>
                </div>

                <div className="relative mx-auto max-w-[560px] min-w-0 flex-[1_1_480px]">
                    <span
                        aria-hidden="true"
                        className={`${dot} top-[6%] left-[4%] size-3 bg-honey`}
                    />
                    <span
                        aria-hidden="true"
                        className={`${dot} top-[14%] right-[18%] size-3 bg-sage`}
                    />
                    <span
                        aria-hidden="true"
                        className={`${dot} right-[2%] bottom-[30%] size-3.5 bg-blush-deep`}
                    />
                    <span
                        aria-hidden="true"
                        className={`${dot} bottom-[10%] left-[8%] size-2.5 bg-dusty-blue`}
                    />
                    <HeroPills
                        src="/images/hero-woman.jpg"
                        alt="A smiling woman in a patterned dress"
                    />
                </div>
            </div>
        </header>
    );
}
