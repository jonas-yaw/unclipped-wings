import type { AdminNavItem, Flash } from '@/types/admin';
import type { Auth } from '@/types/auth';
import type { SiteSettings, SiteShared } from '@/types/site';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            settings: SiteSettings;
            site: SiteShared;
            flash: Flash;
            currentRoute: string | null;
            unreadMessagesCount: number | null;
            adminNav: AdminNavItem[] | null;
            [key: string]: unknown;
        };
    }
}
