# 04 — Data model

Keep it small. Static page copy (About, Our focus, values, mission/vision) lives in `config/site.php` (populated from `content/site-content.md`). Things the client will change live in the database and are managed in the custom admin at `/admin`.

## Tables

### `users`
Laravel default + `is_admin` boolean (default false). Only admins can access `/admin` (`EnsureUserIsAdmin` middleware, alias `admin`).

### `stories`
| column | type | notes |
|---|---|---|
| id | bigint | |
| title | string | |
| slug | string unique | auto from title, editable |
| excerpt | string(300) nullable | used on Home cards; fallback = first 160 chars of body |
| body | longText | plain paragraphs separated by blank lines (render as `<p>`s); no HTML from users |
| privacy_note | string default "Shared with permission. Name withheld to protect privacy." | |
| tint | enum(blush, sage, sand, blue) default blush | card background |
| is_published | boolean default false | |
| published_at | timestamp nullable | ordering |
| sort_order | int default 0 | |
| timestamps | | |

Scope `published()` = `is_published` and `published_at <= now()`.

### `programmes`
| column | type | notes |
|---|---|---|
| id, title, slug | | |
| description | text | |
| image | string nullable | uploaded via admin to the public disk; fallback to seeded file |
| image_position | string default "50% 50%" | CSS object-position |
| sort_order | int | |
| is_published | boolean default true | |
| timestamps | | |

### `activities`
| column | type | notes |
|---|---|---|
| id, title | | |
| description | text | |
| icon | enum(chat, gift, heart, people) | maps to inline SVGs |
| sort_order, is_published, timestamps | | |

### `contact_messages`
| column | type | notes |
|---|---|---|
| id | | |
| first_name, last_name | string | |
| contact | string | email or phone |
| message | text | |
| ip_hash | string nullable | sha256 of IP + app key (spam tracing without storing raw IP) |
| read_at | timestamp nullable | |
| timestamps | | |

### `settings` (key/value)
| key | example value |
|---|---|
| phone | +233 54 2939444 |
| email | info@unclippedwings.com |
| address | Accra, Ghana |
| emergency_number | *(empty until client confirms — see OPEN-QUESTIONS)* |
| instagram_url | https://instagram.com/ |
| facebook_url | https://facebook.com/ |
| notify_email | where contact form emails go (defaults to `email`) |

Cache settings (`Cache::rememberForever('settings')`, cleared on save). Share them to every Inertia page via `HandleInertiaRequests::share()`.

## Seeders

- `AdminUserSeeder` — one admin from `.env` (`ADMIN_EMAIL`, `ADMIN_PASSWORD`).
- `StorySeeder` — the 4 real stories from `content/site-content.md` (published, tints blush/sage/sand/blue).
- `ProgrammeSeeder` — 3 programmes with seeded images (`programme` images: partners / selfie / community photos).
- `ActivitySeeder` — 2 activities.
- `SettingSeeder` — values above.

## Admin (`/admin`) — Inertia + React, custom-built

Same visual language as the site but calmer and denser: teal (`#064054`) sidebar with the light logo, ivory content area, white cards, green primary buttons, Poppins throughout (Newsreader only for page titles).

- **Dashboard:** counts (unread messages, published stories, programmes) + latest 5 messages.
- **Stories:** list (search, published badge, published date, move up/down for order, edit, delete) · create/edit form (title, slug auto-filled but editable, excerpt, body textarea with hint "Separate paragraphs with a blank line", privacy note, tint picker with colour swatches, published toggle + date) · "View on site" link.
- **Programmes:** list + form with image upload (jpg/png/webp, max 4 MB, preview), image position presets (Top / Centre / Bottom) + custom value, published toggle, order.
- **Activities:** list + simple form (title, description, icon select with preview, order, published).
- **Contact messages:** list with unread styling and filter, view message (marks as read), mark unread, delete; unread count badge in the sidebar. No create/edit.
- **Site settings:** one form for the settings keys; saving clears the cache.
- **Admin users:** list, create (name, email, password), delete (cannot delete yourself).
- Every destructive action uses an accessible confirm dialog. Success/error flash messages shown as toasts.
