import { Head, Link, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/site/icon';
import Toast from '@/components/ui/toast';
import { cn } from '@/lib/utils';

type Props = {
    title: string;
    children: ReactNode;
};

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
    const { adminNav, unreadMessagesCount } = usePage().props;

    return (
        <div className="flex h-full flex-col bg-teal px-4 py-6 text-mint">
            <Link
                href="/admin"
                onClick={onNavigate}
                className="mb-8 block px-3"
            >
                <img
                    src="/images/brand/logo-light.png"
                    alt="Unclipped Wings"
                    width={150}
                    height={60}
                    className="h-12 w-auto"
                />
            </Link>
            <nav aria-label="Admin">
                <ul className="flex flex-col gap-1">
                    {(adminNav ?? []).map((item) => {
                        const count =
                            item.badge === 'unreadMessagesCount'
                                ? (unreadMessagesCount ?? 0)
                                : 0;

                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={onNavigate}
                                    aria-current={
                                        item.active ? 'page' : undefined
                                    }
                                    className={cn(
                                        'flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] transition-colors duration-200 ease-brand',
                                        item.active
                                            ? 'bg-white/12 font-medium text-white'
                                            : 'hover:bg-white/8 hover:text-white',
                                    )}
                                >
                                    <Icon
                                        name={item.icon}
                                        size={19}
                                        strokeWidth={1.7}
                                        className="shrink-0 text-sage-on-dark"
                                    />
                                    <span className="grow">{item.label}</span>
                                    {count > 0 && (
                                        <span className="rounded-full bg-sage-tint px-2 py-0.5 text-xs font-semibold text-teal tabular-nums">
                                            {count}
                                            <span className="sr-only">
                                                {' '}
                                                unread
                                            </span>
                                        </span>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </div>
    );
}

function UserMenu() {
    const { auth } = usePage().props;
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) {
            return;
        }

        const onPointer = (e: PointerEvent) => {
            if (!ref.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const onKey = (e: KeyboardEvent) =>
            e.key === 'Escape' && setOpen(false);

        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);

        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    if (!auth.user) {
        return null;
    }

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                aria-expanded={open}
                aria-haspopup="true"
                onClick={() => setOpen(!open)}
                className="flex min-h-11 items-center gap-2 rounded-full px-3 text-[15px] font-medium hover:bg-sage-light"
            >
                <span className="max-w-[160px] truncate">{auth.user.name}</span>
                <Icon name="chevron-down" size={16} />
            </button>
            {open && (
                <div className="absolute right-0 z-40 mt-2 w-60 rounded-2xl border border-sand/70 bg-white p-2 shadow-soft">
                    <p className="truncate px-3 py-2 text-sm text-teal-muted">
                        {auth.user.email}
                    </p>
                    <button
                        type="button"
                        onClick={() => router.post('/logout')}
                        className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[15px] hover:bg-sage-light"
                    >
                        <Icon name="logout" size={18} />
                        Log out
                    </button>
                </div>
            )}
        </div>
    );
}

export default function AdminLayout({ title, children }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const drawerRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const drawer = drawerRef.current;

        if (!drawer) {
            return;
        }

        if (menuOpen && !drawer.open) {
            drawer.showModal();
        } else if (!menuOpen && drawer.open) {
            drawer.close();
        }
    }, [menuOpen]);

    return (
        <>
            <Head title={title}>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <div className="min-h-svh bg-ivory text-teal lg:grid lg:grid-cols-[260px_1fr]">
                <aside className="sticky top-0 hidden h-svh lg:block">
                    <Sidebar />
                </aside>

                <dialog
                    ref={drawerRef}
                    onClose={() => setMenuOpen(false)}
                    onClick={(e) =>
                        e.target === drawerRef.current && setMenuOpen(false)
                    }
                    aria-label="Admin menu"
                    className="m-0 h-svh max-h-none w-[280px] max-w-[85vw] p-0 backdrop:bg-teal/40 lg:hidden"
                >
                    <div className="relative h-full">
                        <Sidebar onNavigate={() => setMenuOpen(false)} />
                        <button
                            type="button"
                            onClick={() => setMenuOpen(false)}
                            className="absolute top-5 right-3 flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10"
                        >
                            <Icon name="close" size={22} />
                            <span className="sr-only">Close menu</span>
                        </button>
                    </div>
                </dialog>

                <div className="flex min-w-0 flex-col">
                    <header className="sticky top-0 z-30 flex min-h-16 items-center gap-3 border-b border-sand/70 bg-ivory/95 px-4 backdrop-blur md:px-8">
                        <button
                            type="button"
                            onClick={() => setMenuOpen(true)}
                            aria-expanded={menuOpen}
                            className="-ml-1 flex size-11 items-center justify-center rounded-full hover:bg-sage-light lg:hidden"
                        >
                            <Icon name="menu" size={22} />
                            <span className="sr-only">Open menu</span>
                        </button>
                        <p className="grow truncate text-[15px] font-medium text-teal-muted">
                            {title}
                        </p>
                        <UserMenu />
                    </header>

                    <main
                        id="main"
                        className="mx-auto w-full max-w-[1120px] px-4 py-8 md:px-8 md:py-10"
                    >
                        {children}
                    </main>
                </div>
            </div>

            <Toast />
        </>
    );
}
