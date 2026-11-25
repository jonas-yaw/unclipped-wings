import { useForm, usePage } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import Button from '@/components/site/button';
import Container from '@/components/site/container';
import { telHref } from '@/components/site/footer';
import Icon from '@/components/site/icon';
import type { IconName } from '@/components/site/icon';
import PageHeader from '@/components/site/page-header';
import SiteLayout from '@/layouts/site-layout';
import { focusFirstError } from '@/lib/focus-first-error';
import { cn } from '@/lib/utils';

type Props = {
    content: {
        title: string;
        heading: string;
        rows: { phone: string; email: string; address: string };
        form: {
            heading: string;
            first_name: string;
            last_name: string;
            contact: string;
            message: string;
            button: string;
            success: string;
            error: string;
        };
    };
    formToken: string;
};

const fieldClass =
    'block w-full rounded-xl border border-field-border bg-white px-[18px] text-[15px] text-teal placeholder:text-placeholder focus:border-green focus:outline-2 focus:outline-offset-1 focus:outline-green aria-invalid:border-danger';

function InfoRow({
    icon,
    tint,
    label,
    href,
    children,
}: {
    icon: IconName;
    tint: string;
    label: string;
    href?: string;
    children: ReactNode;
}) {
    const inner = (
        <>
            <span
                className={cn(
                    'flex size-14 shrink-0 items-center justify-center rounded-full text-green',
                    tint,
                )}
            >
                <Icon name={icon} size={22} />
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[15px] font-semibold">{label}</span>
                <span className="text-base break-words text-teal-muted">
                    {children}
                </span>
            </span>
        </>
    );

    return href ? (
        <a
            href={href}
            className="flex items-center gap-[18px] text-teal no-underline hover:text-teal"
        >
            {inner}
        </a>
    ) : (
        <div className="flex items-center gap-[18px]">{inner}</div>
    );
}

function Field({
    id,
    label,
    error,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div>
            <label htmlFor={id} className="sr-only">
                {label}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} className="mt-2 text-sm text-danger">
                    {error}
                </p>
            )}
        </div>
    );
}

export default function Contact({ content, formToken }: Props) {
    const { settings, flash } = usePage().props;
    const { form: copy } = content;
    const successRef = useRef<HTMLParagraphElement>(null);

    const { data, setData, post, processing, errors } = useForm({
        first_name: '',
        last_name: '',
        contact: '',
        message: '',
        website: '',
        form_token: formToken,
    });

    useEffect(() => {
        if (flash.success) {
            successRef.current?.focus();
        }
    }, [flash.success]);

    const submit = (event: FormEvent) => {
        event.preventDefault();
        post('/contact', { preserveScroll: true, onError: focusFirstError });
    };

    const described = (key: keyof typeof errors) =>
        errors[key]
            ? { 'aria-invalid': true, 'aria-describedby': `${key}-error` }
            : {};

    const errorText = copy.error.replace(':phone', settings.phone ?? '');

    return (
        <SiteLayout
            title={content.title}
            description={content.heading}
            header={<PageHeader title={content.title} active="contact" />}
            showCta={false}
        >
            <Container>
                <div className="flex flex-wrap items-start gap-x-24 gap-y-14 rounded-panel bg-white px-6 py-12 md:px-20 md:py-[72px]">
                    <div className="min-w-0 flex-[1_1_340px]">
                        <h2 className="max-w-[420px] font-serif text-[32px] leading-[1.15] md:text-[40px]">
                            {content.heading}
                        </h2>
                        <div className="mt-11 flex flex-col gap-7">
                            {settings.phone && (
                                <InfoRow
                                    icon="phone"
                                    tint="bg-sage-light"
                                    label={content.rows.phone}
                                    href={telHref(settings.phone)}
                                >
                                    {settings.phone}
                                </InfoRow>
                            )}
                            {settings.email && (
                                <InfoRow
                                    icon="mail"
                                    tint="bg-blush"
                                    label={content.rows.email}
                                    href={`mailto:${settings.email}`}
                                >
                                    {settings.email}
                                </InfoRow>
                            )}
                            {settings.address && (
                                <InfoRow
                                    icon="pin"
                                    tint="bg-sand"
                                    label={content.rows.address}
                                >
                                    {settings.address}
                                </InfoRow>
                            )}
                        </div>
                    </div>

                    <div className="min-w-0 flex-[1.3_1_420px]">
                        <h2 className="mb-8 font-serif text-[32px] leading-[1.15] md:text-[40px]">
                            {copy.heading}
                        </h2>

                        {flash.success ? (
                            <p
                                ref={successRef}
                                tabIndex={-1}
                                role="status"
                                className="rounded-card bg-sage-light px-7 py-8 text-[17px] leading-[1.7] outline-none"
                            >
                                {copy.success}
                            </p>
                        ) : (
                            <form
                                onSubmit={submit}
                                noValidate
                                className="flex flex-col gap-4"
                            >
                                {flash.error && (
                                    <p
                                        role="alert"
                                        className="rounded-xl bg-blush px-[18px] py-4 text-[15px] leading-[1.6]"
                                    >
                                        {errorText}
                                    </p>
                                )}
                                <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
                                    <Field
                                        id="first_name"
                                        label={copy.first_name}
                                        error={errors.first_name}
                                    >
                                        <input
                                            id="first_name"
                                            type="text"
                                            autoComplete="given-name"
                                            placeholder={copy.first_name}
                                            required
                                            maxLength={80}
                                            value={data.first_name}
                                            onChange={(e) =>
                                                setData(
                                                    'first_name',
                                                    e.target.value,
                                                )
                                            }
                                            className={cn(
                                                fieldClass,
                                                'min-h-14',
                                            )}
                                            {...described('first_name')}
                                        />
                                    </Field>
                                    <Field
                                        id="last_name"
                                        label={copy.last_name}
                                        error={errors.last_name}
                                    >
                                        <input
                                            id="last_name"
                                            type="text"
                                            autoComplete="family-name"
                                            placeholder={copy.last_name}
                                            maxLength={80}
                                            value={data.last_name}
                                            onChange={(e) =>
                                                setData(
                                                    'last_name',
                                                    e.target.value,
                                                )
                                            }
                                            className={cn(
                                                fieldClass,
                                                'min-h-14',
                                            )}
                                            {...described('last_name')}
                                        />
                                    </Field>
                                </div>
                                <Field
                                    id="contact"
                                    label={copy.contact}
                                    error={errors.contact}
                                >
                                    <input
                                        id="contact"
                                        type="text"
                                        autoComplete="email"
                                        placeholder={copy.contact}
                                        required
                                        maxLength={120}
                                        value={data.contact}
                                        onChange={(e) =>
                                            setData('contact', e.target.value)
                                        }
                                        className={cn(fieldClass, 'min-h-14')}
                                        {...described('contact')}
                                    />
                                </Field>
                                <Field
                                    id="message"
                                    label={copy.message}
                                    error={errors.message}
                                >
                                    <textarea
                                        id="message"
                                        placeholder={copy.message}
                                        required
                                        maxLength={3000}
                                        value={data.message}
                                        onChange={(e) =>
                                            setData('message', e.target.value)
                                        }
                                        className={cn(
                                            fieldClass,
                                            'min-h-[180px] resize-y py-4',
                                        )}
                                        {...described('message')}
                                    />
                                </Field>
                                <div
                                    aria-hidden="true"
                                    className="absolute -left-[9999px] h-px w-px overflow-hidden"
                                >
                                    <label htmlFor="website">Website</label>
                                    <input
                                        id="website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={data.website}
                                        onChange={(e) =>
                                            setData('website', e.target.value)
                                        }
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="mt-2 min-h-[52px] self-start px-[30px] disabled:cursor-wait disabled:opacity-60"
                                >
                                    {copy.button}
                                    <Icon
                                        name="arrow-right"
                                        size={16}
                                        strokeWidth={2}
                                    />
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </Container>
            <div aria-hidden="true" className="h-[88px] md:h-[140px]" />
        </SiteLayout>
    );
}
