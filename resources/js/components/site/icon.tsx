import type { SVGProps } from 'react';

const strokeIcons = {
    heart: (
        <path d="M12 21s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 12C19 16.6 12 21 12 21z" />
    ),
    people: (
        <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 14.3A6 6 0 0 1 22 20" />
    ),
    home: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
    leaf: (
        <path d="M12 3c4 3 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 2-7 6-10zM12 21v-8" />
    ),
    shield: <path d="M12 3l7 3v6c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6z" />,
    megaphone: (
        <path d="M4 10v4h3l5 4V6L7 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
    ),
    chat: <path d="M4 5h16v10H9l-5 4z" />,
    gift: (
        <path d="M3 8h18v4H3zM5 12v8h14v-8M12 8v12M12 8c-2-4-6-4-6-1s6 1 6 1zM12 8c2-4 6-4 6-1s-6 1-6 1z" />
    ),
    phone: (
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    ),
    mail: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
        </>
    ),
    pin: (
        <>
            <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
        </>
    ),
    'arrow-right': <path d="M5 12h14M13 6l6 6-6 6" />,
    'arrow-left': <path d="M19 12H5M11 6l-6 6 6 6" />,
    'arrow-up': <path d="M12 19V5M6 11l6-6 6 6" />,
    'arrow-up-right': <path d="M7 17 17 7M8 7h9v9" />,
    info: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16.5v.01" />
        </>
    ),
    instagram: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <path d="M17.5 6.5v.01" />
        </>
    ),
    facebook: (
        <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    // Admin
    book: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7" />,
    grid: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
    settings: (
        <>
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
        </>
    ),
    'chevron-up': <path d="m6 15 6-6 6 6" />,
    'chevron-down': <path d="m6 9 6 6 6-6" />,
    edit: <path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />,
    trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
    external: <path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />,
    search: (
        <>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
        </>
    ),
    logout: <path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" />,
    check: <path d="m5 12 5 5 9-10" />,
};

export type IconName = keyof typeof strokeIcons | 'quote';

type Props = Omit<SVGProps<SVGSVGElement>, 'name'> & {
    name: IconName;
    size?: number;
};

export default function Icon({ name, size = 24, ...props }: Props) {
    if (name === 'quote') {
        return (
            <svg
                aria-hidden="true"
                width={size * (40 / 32)}
                height={size}
                viewBox="0 0 40 32"
                fill="currentColor"
                {...props}
            >
                <path d="M0 32V19C0 8 6 1.5 16 0l1.6 4.4C11.8 6 8.8 9.8 8.6 15H16v17zm22 0V19C22 8 28 1.5 38 0l1.6 4.4C33.8 6 30.8 9.8 30.6 15H38v17z" />
            </svg>
        );
    }

    return (
        <svg
            aria-hidden="true"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            {strokeIcons[name]}
        </svg>
    );
}
