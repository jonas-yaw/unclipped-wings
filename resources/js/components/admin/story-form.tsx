import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import Icon from '@/components/site/icon';
import { storyTints } from '@/components/site/story-preview-card';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import DateField from '@/components/ui/date-field';
import TextField from '@/components/ui/text-field';
import TextareaField from '@/components/ui/textarea-field';
import ToggleField from '@/components/ui/toggle-field';
import { focusFirstError } from '@/lib/focus-first-error';
import { cn } from '@/lib/utils';
import type { Story } from '@/types/site';

export type StoryFormData = {
    title: string;
    slug: string;
    excerpt: string;
    body: string;
    privacy_note: string;
    tint: Story['tint'];
    is_published: boolean;
    published_at: string;
};

const tints: { value: Story['tint']; label: string }[] = [
    { value: 'blush', label: 'Blush' },
    { value: 'sage', label: 'Sage' },
    { value: 'sand', label: 'Sand' },
    { value: 'blue', label: 'Blue' },
];

export function slugify(value: string): string {
    return value
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function nowForInput(): string {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());

    return now.toISOString().slice(0, 16);
}

type Props = {
    initial: StoryFormData;
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
};

export default function StoryForm({
    initial,
    action,
    method,
    submitLabel,
}: Props) {
    const { data, setData, submit, processing, errors } =
        useForm<StoryFormData>(initial);
    const [slugEdited, setSlugEdited] = useState(method === 'put');

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        submit(method, action, {
            preserveScroll: true,
            onError: focusFirstError,
        });
    };

    return (
        <form onSubmit={onSubmit} noValidate>
            <div className="grid gap-6 lg:grid-cols-[1fr_300px] lg:items-start">
                <Card className="flex flex-col gap-6 p-6 md:p-8">
                    <TextField
                        id="title"
                        label="Title"
                        required
                        value={data.title}
                        onChange={(value) => {
                            setData((current) => ({
                                ...current,
                                title: value,
                                slug: slugEdited
                                    ? current.slug
                                    : slugify(value),
                            }));
                        }}
                        error={errors.title}
                    />
                    <TextField
                        id="slug"
                        label="Slug"
                        value={data.slug}
                        onChange={(value) => {
                            setSlugEdited(true);
                            setData('slug', value);
                        }}
                        onBlur={() => setData('slug', slugify(data.slug))}
                        error={errors.slug}
                        hint={data.slug ? `/stories/${data.slug}` : undefined}
                    />
                    <TextareaField
                        id="excerpt"
                        label="Excerpt"
                        rows={3}
                        maxLength={300}
                        counter
                        value={data.excerpt}
                        onChange={(value) => setData('excerpt', value)}
                        error={errors.excerpt}
                    />
                    <TextareaField
                        id="body"
                        label="Story"
                        required
                        rows={16}
                        value={data.body}
                        onChange={(value) => setData('body', value)}
                        error={errors.body}
                        hint="Separate paragraphs with a blank line"
                    />
                    <TextField
                        id="privacy_note"
                        label="Privacy note"
                        required
                        value={data.privacy_note}
                        onChange={(value) => setData('privacy_note', value)}
                        error={errors.privacy_note}
                    />
                </Card>

                <div className="flex flex-col gap-6">
                    <Card className="flex flex-col gap-5 p-6">
                        <ToggleField
                            id="is_published"
                            label="Published"
                            checked={data.is_published}
                            onChange={(checked) =>
                                setData((current) => ({
                                    ...current,
                                    is_published: checked,
                                    published_at:
                                        checked && !current.published_at
                                            ? nowForInput()
                                            : current.published_at,
                                }))
                            }
                            error={errors.is_published}
                        />
                        <DateField
                            id="published_at"
                            label="Published date"
                            value={data.published_at}
                            onChange={(value) => setData('published_at', value)}
                            error={errors.published_at}
                        />
                    </Card>

                    <Card className="p-6">
                        <fieldset>
                            <legend className="mb-3 text-sm font-medium">
                                Card colour
                            </legend>
                            <div className="flex flex-wrap gap-3">
                                {tints.map((tint) => (
                                    <label
                                        key={tint.value}
                                        className="relative cursor-pointer"
                                    >
                                        <input
                                            type="radio"
                                            name="tint"
                                            value={tint.value}
                                            checked={data.tint === tint.value}
                                            onChange={() =>
                                                setData('tint', tint.value)
                                            }
                                            className="peer sr-only"
                                        />
                                        <span
                                            className={cn(
                                                'flex size-12 items-center justify-center rounded-full border border-teal/15 text-teal peer-checked:ring-2 peer-checked:ring-green peer-checked:ring-offset-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-green',
                                                storyTints[tint.value],
                                            )}
                                        >
                                            {data.tint === tint.value && (
                                                <Icon name="check" size={18} />
                                            )}
                                        </span>
                                        <span className="sr-only">
                                            {tint.label}
                                        </span>
                                    </label>
                                ))}
                            </div>
                            {errors.tint && (
                                <p className="mt-2 text-sm text-danger">
                                    {errors.tint}
                                </p>
                            )}
                        </fieldset>
                    </Card>

                    <div className="flex flex-wrap gap-3">
                        <Button type="submit" disabled={processing}>
                            {submitLabel}
                        </Button>
                        <Button variant="secondary" href="/admin/stories">
                            Cancel
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
