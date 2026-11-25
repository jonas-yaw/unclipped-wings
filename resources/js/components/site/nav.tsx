import { Link, usePage } from '@inertiajs/react';
import { useEffect, useId, useRef, useState } from 'react';
import { responsive } from '@/lib/images';
import { cn } from '@/lib/utils';
import Button from './button';
import Icon from './icon';

type Props = {
    /** Route name of the active link; defaults to the current route. */
    active?: string;
};

export default function Nav({ active }: Props) {
    const { site, currentRoute } = usePage().props;
    const current = active ?? currentRoute;
    const [open, setOpen] = useState(false);
    const panelId = useId();
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) {
            return;
        }

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpen(false);
                toggleRef.current?.focus();
            }
        };
        window.addEventListener('keydown', onKey);

        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    return (
        <nav
            aria-label="Main"
            className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-x-8 gap-y-4 p-6"
        >
            <Link href="/" className="inline-flex min-h-11 items-center">
                <img
                    {...responsive('/images/brand/logo.png', '121px')}
                    alt={site.name}
                    width={121}
                    height={60}
                    className="block h-[60px] w-auto"
                />
            </Link>

            <div className="hidden flex-wrap items-center gap-x-7 gap-y-1 min-[900px]:flex">
                {site.nav.map((item) => (
                    <NavLink
                        key={item.href}
                        item={item}
                        active={item.route === current}
                    />
                ))}
            </div>

            <Button
                href={site.nav_cta.href}
                size="sm"
                className="hidden min-[900px]:inline-flex"
            >
                {site.nav_cta.label}
            </Button>

            <button
                ref={toggleRef}
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full text-teal min-[900px]:hidden"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((o) => !o)}
            >
                <span className="sr-only">Menu</span>
                <Icon name={open ? 'close' : 'menu'} />
            </button>

            <div
                id={panelId}
                hidden={!open}
                className="w-full rounded-card bg-white p-6 min-[900px]:hidden"
            >
                <ul className="flex flex-col">
                    {site.nav.map((item) => (
                        <li key={item.href}>
                            <NavLink
                                item={item}
                                active={item.route === current}
                                block
                            />
                        </li>
                    ))}
                </ul>
                <Button href={site.nav_cta.href} className="mt-4 w-full">
                    {site.nav_cta.label}
                </Button>
            </div>
        </nav>
    );
}

function NavLink({
    item,
    active,
    block = false,
}: {
    item: { label: string; href: string };
    active: boolean;
    block?: boolean;
}) {
    return (
        <Link
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
                'border-b-2 py-3 text-[15px] no-underline',
                active
                    ? 'border-green font-semibold text-teal'
                    : 'border-transparent font-medium text-teal-muted hover:text-teal',
                block
                    ? 'flex min-h-11 items-center self-start'
                    : 'inline-block',
                block && 'w-fit',
            )}
        >
            {item.label}
        </Link>
    );
}
