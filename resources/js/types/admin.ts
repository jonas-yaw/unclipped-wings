import type { IconName } from '@/components/site/icon';

export type AdminNavItem = {
    label: string;
    href: string;
    icon: IconName;
    badge: 'unreadMessagesCount' | null;
    active: boolean;
};

export type Flash = {
    success: string | boolean | null;
    error: string | boolean | null;
};

export type PaginatorLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type Paginated<T> = {
    data: T[];
    links: PaginatorLink[];
    from: number | null;
    to: number | null;
    total: number;
    current_page: number;
    last_page: number;
};
