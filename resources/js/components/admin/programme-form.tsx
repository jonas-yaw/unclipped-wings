import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { slugify } from '@/components/admin/story-form';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import ImageField from '@/components/ui/image-field';
import TextField from '@/components/ui/text-field';
import TextareaField from '@/components/ui/textarea-field';
import ToggleField from '@/components/ui/toggle-field';
import { focusFirstError } from '@/lib/focus-first-error';
import { cn } from '@/lib/utils';

export type ProgrammeFormData = {
    title: string;
    slug: string;
    description: string;
    image_position: string;
    is_published: boolean;
};

const presets = [
    { label: 'Top', value: '50% 0%' },
    { label: 'Centre', value: '50% 50%' },
    { label: 'Bottom', value: '50% 100%' },
];

type Props = {
    initial: ProgrammeFormData;
    imageUrl?: string | null;
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
};

export default function ProgrammeForm({
    initial,
    imageUrl,
    action,
    method,
    submitLabel,
}: Props) {
    const { data, setData, transform, post, processing, errors } = useForm<
        ProgrammeFormData & { image: File | null }
    >({ ...initial, image: null });
    const [slugEdited, setSlugEdited] = useState(method === 'put');
    const [custom, setCustom] = useState(
        !presets.some((preset) => preset.value === initial.image_position),
    );

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        // File uploads must be sent as multipart POST; Laravel reads _method.
        transform((current) =>
            method === 'put' ? { ...current, _method: 'put' } : current,
        );
        post(action, {
            forceFormData: true,
            preserveScroll: true,
            onError: focusFirstError,
        });
    };

    const positionChoices = [...presets, { label: 'Custom', value: 'custom' }];
    const selected = custom ? 'custom' : data.image_position;

    return (
        <form onSubmit={onSubmit} noValidate>
            <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
                <Card className="flex flex-col gap-6 p-6 md:p-8">
                    <TextField
                        id="title"
                        label="Title"
                        required
                        value={data.title}
                        onChange={(value) =>
                            setData((current) => ({
                                ...current,
                                title: value,
                                slug: slugEdited
                                    ? current.slug
                                    : slugify(value),
                            }))
                        }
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
                    />
                    <TextareaField
                        id="description"
                        label="Description"
                        required
                        rows={6}
                        value={data.description}
                        onChange={(value) => setData('description', value)}
                        error={errors.description}
                    />
                </Card>

                <div className="flex flex-col gap-6">
                    <Card className="flex flex-col gap-6 p-6">
                        <ImageField
                            id="image"
                            label="Image"
                            currentUrl={imageUrl}
                            onChange={(file) => setData('image', file)}
                            previewClassName="aspect-[800/864]"
                            previewStyle={{
                                objectPosition: data.image_position,
                            }}
                            error={errors.image}
                        />

                        <fieldset className="flex flex-col gap-3">
                            <legend className="mb-3 text-sm font-medium">
                                Image position
                            </legend>
                            <div className="flex flex-wrap gap-2">
                                {positionChoices.map((choice) => (
                                    <label
                                        key={choice.value}
                                        className="cursor-pointer"
                                    >
                                        <input
                                            type="radio"
                                            name="image_position_preset"
                                            value={choice.value}
                                            checked={selected === choice.value}
                                            onChange={() => {
                                                if (choice.value === 'custom') {
                                                    setCustom(true);

                                                    return;
                                                }

                                                setCustom(false);
                                                setData(
                                                    'image_position',
                                                    choice.value,
                                                );
                                            }}
                                            className="peer sr-only"
                                        />
                                        <span
                                            className={cn(
                                                'inline-flex min-h-11 items-center rounded-full border border-field-border px-4 text-sm font-medium peer-checked:border-teal peer-checked:bg-teal peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green',
                                            )}
                                        >
                                            {choice.label}
                                        </span>
                                    </label>
                                ))}
                            </div>
                            {custom && (
                                <TextField
                                    id="image_position"
                                    label="Custom position"
                                    value={data.image_position}
                                    onChange={(value) =>
                                        setData('image_position', value)
                                    }
                                    placeholder="50% 30%"
                                    error={errors.image_position}
                                />
                            )}
                            {!custom && errors.image_position && (
                                <p className="text-sm text-danger">
                                    {errors.image_position}
                                </p>
                            )}
                        </fieldset>
                    </Card>

                    <Card className="p-6">
                        <ToggleField
                            id="is_published"
                            label="Published"
                            checked={data.is_published}
                            onChange={(checked) =>
                                setData('is_published', checked)
                            }
                            error={errors.is_published}
                        />
                    </Card>

                    <div className="flex flex-wrap gap-3">
                        <Button type="submit" disabled={processing}>
                            {submitLabel}
                        </Button>
                        <Button variant="secondary" href="/admin/programmes">
                            Cancel
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
