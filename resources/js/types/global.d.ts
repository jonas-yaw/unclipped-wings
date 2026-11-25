import type { Auth } from '@/types/auth';
import type { SiteSettings, SiteShared } from '@/types/site';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            settings: SiteSettings;
            site: SiteShared;
            flash: { success: boolean; error: boolean };
            currentRoute: string | null;
            [key: string]: unknown;
        };
    }
}
