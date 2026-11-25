import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { responsive } from '@/lib/images';
import Button from './button';
import Icon from './icon';
import type { IconName } from './icon';

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export default function Footer({ showCta = true }: { showCta?: boolean }) {
    const { site, settings } = usePage().props;
    const { footer } = site;

    return (
        <footer className="bg-teal">
            {showCta && <CtaBand />}

            <div className="mx-auto max-w-content px-6 pt-20 pb-10 text-mint md:pt-[104px]">
                <div className="flex flex-wrap gap-x-12 gap-y-14">
                    <div className="flex min-w-0 flex-[2_1_300px] flex-col items-start gap-6">
                        <Link
                            href="/"
                            className="inline-flex min-h-11 items-center"
                        >
                            <img
                                {...responsive(
                                    '/images/brand/logo-light.png',
                                    '169px',
                                )}
                                loading="lazy"
                                alt={site.name}
                                width={169}
                                height={84}
                                className="block h-[84px] w-auto"
                            />
                        </Link>
                        <p className="font-serif text-[21px] leading-[1.3] text-sage-on-dark italic">
                            {site.tagline}
                        </p>
                        <p className="max-w-[320px] text-[15px] leading-[1.7]">
                            {footer.description}
                        </p>
                        <Button
                            href={site.nav_cta.href}
                            variant="light-on-dark"
                        >
                            {site.nav_cta.label}
                        </Button>
                    </div>

                    <FooterColumn
                        heading={footer.contact_heading}
                        className="flex-[1.4_1_220px]"
                        gap="gap-4"
                    >
                        {settings.address && (
                            <ContactRow icon="pin">
                                {settings.address}
                            </ContactRow>
                        )}
                        {settings.phone && (
                            <ContactRow
                                icon="phone"
                                href={telHref(settings.phone)}
                            >
                                {settings.phone}
                            </ContactRow>
                        )}
                        {settings.email && (
                            <ContactRow
                                icon="mail"
                                href={`mailto:${settings.email}`}
                            >
                                {settings.email}
                            </ContactRow>
                        )}
                    </FooterColumn>

                    <FooterColumn heading={footer.explore_heading}>
                        {footer.explore.map((item) => (
                            <FooterLink key={item.label} href={item.href}>
                                {item.label}
                            </FooterLink>
                        ))}
                    </FooterColumn>

                    <FooterColumn heading={footer.focus_heading}>
                        {footer.focus.map((item) => (
                            <FooterLink key={item.label} href={item.href}>
                                {item.label}
                            </FooterLink>
                        ))}
                    </FooterColumn>
                </div>

                <div className="mt-[88px] flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-mint/25 pt-7 text-sm">
                    <span>{footer.copyright}</span>
                    <div className="flex gap-3">
                        {settings.instagram_url && (
                            <SocialLink
                                href={settings.instagram_url}
                                label="Instagram"
                                icon="instagram"
                            />
                        )}
                        {settings.facebook_url && (
                            <SocialLink
                                href={settings.facebook_url}
                                label="Facebook"
                                icon="facebook"
                            />
                        )}
                    </div>
                </div>
            </div>
        </footer>
    );
}

function CtaBand() {
    const { site, settings } = usePage().props;
    const band = site.cta_band;

    return (
        <section className="relative overflow-hidden bg-green px-6 pt-24 pb-24 text-white md:pt-32 md:pb-[136px]">
            <svg
                aria-hidden="true"
                width="150"
                height="150"
                viewBox="0 0 96 96"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="absolute top-[227px] left-px hidden text-blush md:block"
            >
                <path d="M70 22C58 8 22 12 14 38c-7 24 16 44 40 38 22-6 30-30 18-48-6-9-18-14-30-12" />
                <path d="M44 18c-14 4-24 16-22 30" />
            </svg>
            <svg
                aria-hidden="true"
                width="120"
                height="70"
                viewBox="0 0 120 70"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute top-6 -right-1 w-20 text-sand md:top-[54px] md:w-[120px]"
            >
                <path d="M112 10c-8-6-22-4-26 8-3 10 8 16 14 8 6-8-4-18-18-12C66 20 46 36 22 50" />
                <path d="M20 34l2 17 16-2" />
            </svg>

            <div className="relative mx-auto max-w-[880px] text-center">
                <h2 className="mx-auto max-w-[760px] font-serif text-[clamp(2.25rem,4vw+1rem,3.75rem)] leading-[1.08] tracking-[-0.015em]">
                    {band.heading}
                </h2>
                <div className="mt-14 flex flex-wrap justify-center gap-x-16 gap-y-6">
                    {settings.email && (
                        <BandItem
                            icon="mail"
                            label={band.email_label}
                            href={`mailto:${settings.email}`}
                        >
                            {settings.email}
                        </BandItem>
                    )}
                    {settings.phone && (
                        <BandItem
                            icon="phone"
                            label={band.phone_label}
                            href={telHref(settings.phone)}
                        >
                            {settings.phone}
                        </BandItem>
                    )}
                </div>
            </div>
        </section>
    );
}

function BandItem({
    icon,
    label,
    href,
    children,
}: {
    icon: IconName;
    label: string;
    href: string;
    children: ReactNode;
}) {
    return (
        <a
            href={href}
            className="inline-flex items-center gap-4 text-left text-white no-underline"
        >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-green">
                <Icon name={icon} size={22} />
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[15px] text-white/90">{label}</span>
                <span className="text-lg font-medium break-words md:text-xl">
                    {children}
                </span>
            </span>
        </a>
    );
}

function FooterColumn({
    heading,
    className = 'flex-[1_1_160px]',
    gap = 'gap-3.5',
    children,
}: {
    heading: string;
    className?: string;
    gap?: string;
    children: ReactNode;
}) {
    return (
        <div className={`min-w-0 ${className}`}>
            <h2 className="mb-6 text-sm font-semibold tracking-[0.08em] text-white uppercase">
                {heading}
            </h2>
            <div className={`flex flex-col text-[15px] ${gap}`}>{children}</div>
        </div>
    );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link
            href={href}
            className="w-fit text-mint no-underline hover:text-white"
        >
            {children}
        </Link>
    );
}

function ContactRow({
    icon,
    href,
    children,
}: {
    icon: IconName;
    href?: string;
    children: ReactNode;
}) {
    const content = (
        <>
            <Icon
                name={icon}
                size={18}
                className="mt-[3px] shrink-0 text-sage-on-dark"
            />
            <span className="min-w-0 break-words">{children}</span>
        </>
    );

    return href ? (
        <a
            href={href}
            className="flex w-fit gap-3 text-mint no-underline hover:text-white"
        >
            {content}
        </a>
    ) : (
        <span className="flex gap-3">{content}</span>
    );
}

function SocialLink({
    href,
    label,
    icon,
}: {
    href: string;
    label: string;
    icon: IconName;
}) {
    return (
        <a
            href={href}
            aria-label={label}
            className="flex size-11 items-center justify-center rounded-full border border-mint/40 text-white"
        >
            <Icon name={icon} size={18} />
        </a>
    );
}
