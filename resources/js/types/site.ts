export type SiteNavItem = { label: string; href: string; route?: string };

export type SiteSettings = {
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    emergency_number?: string | null;
    instagram_url?: string | null;
    facebook_url?: string | null;
};

export type SiteShared = {
    name: string;
    tagline: string;
    nav: SiteNavItem[];
    nav_cta: SiteNavItem;
    cta_band: { heading: string; email_label: string; phone_label: string };
    footer: {
        description: string;
        contact_heading: string;
        explore_heading: string;
        explore: SiteNavItem[];
        focus_heading: string;
        focus: SiteNavItem[];
        copyright: string;
    };
};

export type Programme = {
    id: number;
    title: string;
    slug: string;
    description: string;
    image_url: string | null;
    image_position: string;
};

export type Activity = {
    id: number;
    title: string;
    description: string;
    icon: 'chat' | 'gift' | 'heart' | 'people';
};

export type Story = {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    paragraphs: string[];
    privacy_note: string;
    tint: 'blush' | 'sage' | 'sand' | 'blue';
    published_at: string | null;
};
