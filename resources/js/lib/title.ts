export const appName = import.meta.env.VITE_APP_NAME || 'Unclipped Wings';

/** "Page - Unclipped Wings"; titles that already name the site are kept. */
export function formatTitle(title?: string): string {
    if (!title) {
        return appName;
    }

    return title.includes(appName) ? title : `${title} - ${appName}`;
}
