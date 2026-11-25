import { Link } from '@inertiajs/react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const variants = {
    primary: 'bg-green text-white hover:bg-green-dark',
    secondary: 'border border-field-border bg-white text-teal hover:bg-sage-light',
    danger: 'bg-danger text-white hover:bg-danger-dark',
    ghost: 'text-teal hover:bg-sage-light',
};

const sizes = {
    md: 'min-h-11 px-5 text-[15px]',
    sm: 'min-h-9 px-3.5 text-sm',
    icon: 'size-11 justify-center',
};

type BaseProps = {
    variant?: keyof typeof variants;
    size?: keyof typeof sizes;
    className?: string;
    children: ReactNode;
};

type Props = BaseProps &
    (
        | ({ href: string; external?: boolean } & Omit<
              ComponentProps<'a'>,
              'href' | 'className' | 'children'
          >)
        | ({ href?: undefined; external?: undefined } & Omit<
              ComponentProps<'button'>,
              'className' | 'children'
          >)
    );

export default function Button({
    variant = 'primary',
    size = 'md',
    className,
    children,
    ...props
}: Props) {
    const classes = cn(
        'inline-flex shrink-0 items-center gap-2 rounded-full font-medium whitespace-nowrap no-underline transition-colors duration-200 ease-brand disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
    );

    if (props.href === undefined) {
        const {
            type = 'button',
            external: _external,
            ...rest
        } = props as ComponentProps<'button'> & { external?: undefined };

        return (
            <button type={type} className={classes} {...rest}>
                {children}
            </button>
        );
    }

    const { href, external, ...rest } = props;

    if (external) {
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
