import { Link } from '@inertiajs/react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const variants = {
    primary: 'bg-green text-white',
    outline: 'border-[1.5px] border-teal text-teal',
    dark: 'bg-teal text-white',
    'light-on-dark': 'bg-sage-tint text-teal',
    'light-on-band': 'bg-sand text-teal',
};

const sizes = {
    md: 'min-h-[50px] px-[26px]',
    sm: 'min-h-[46px] px-6',
};

type BaseProps = {
    variant?: keyof typeof variants;
    size?: keyof typeof sizes;
    className?: string;
    children: ReactNode;
};

type Props = BaseProps &
    (
        | ({ href: string } & Omit<
              ComponentProps<'a'>,
              'href' | 'className' | 'children'
          >)
        | ({ href?: undefined } & Omit<
              ComponentProps<'button'>,
              'className' | 'children'
          >)
    );

const external = /^(https?:|mailto:|tel:|#)/;

export default function Button({
    variant = 'primary',
    size = 'md',
    className,
    children,
    ...props
}: Props) {
    const classes = cn(
        'inline-flex items-center justify-center gap-2.5 rounded-full text-[15px] font-semibold no-underline transition-opacity duration-200 ease-brand hover:opacity-90',
        variants[variant],
        sizes[size],
        className,
    );

    if (props.href === undefined) {
        const { type = 'button', ...rest } = props as ComponentProps<'button'>;

        return (
            <button type={type} className={classes} {...rest}>
                {children}
            </button>
        );
    }

    const { href, ...rest } = props as ComponentProps<'a'> & { href: string };

    if (external.test(href)) {
        return (
            <a href={href} className={classes} {...rest}>
                {children}
            </a>
        );
    }

    return (
        <Link href={href} className={classes} {...(rest as object)}>
            {children}
        </Link>
    );
}
