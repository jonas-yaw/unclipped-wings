import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Icon from '@/components/site/icon';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import SelectField from '@/components/ui/select-field';
import TextField from '@/components/ui/text-field';
import TextareaField from '@/components/ui/textarea-field';
import ToggleField from '@/components/ui/toggle-field';
import { focusFirstError } from '@/lib/focus-first-error';
import type { Activity } from '@/types/site';

export type ActivityFormData = {
    title: string;
    description: string;
    icon: Activity['icon'];
    is_published: boolean;
};

export const activityIcons: { value: Activity['icon']; label: string }[] = [
    { value: 'chat', label: 'Chat' },
    { value: 'gift', label: 'Gift' },
    { value: 'heart', label: 'Heart' },
    { value: 'people', label: 'People' },
];

type Props = {
    initial: ActivityFormData;
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
};

export default function ActivityForm({
    initial,
    action,
    method,
    submitLabel,
}: Props) {
    const { data, setData, submit, processing, errors } =
        useForm<ActivityFormData>(initial);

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
                        onChange={(value) => setData('title', value)}
                        error={errors.title}
                    />
                    <TextareaField
                        id="description"
                        label="Description"
                        required
                        rows={5}
                        value={data.description}
                        onChange={(value) => setData('description', value)}
                        error={errors.description}
                    />
                </Card>

                <div className="flex flex-col gap-6">
                    <Card className="flex flex-col gap-6 p-6">
                        <div className="flex items-end gap-4">
                            <div className="min-w-0 flex-1">
                                <SelectField
                                    id="icon"
                                    label="Icon"
                                    value={data.icon}
                                    onChange={(value) =>
                                        setData(
                                            'icon',
                                            value as Activity['icon'],
                                        )
                                    }
                                    options={activityIcons}
                                    error={errors.icon}
                                />
                            </div>
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blush text-green">
                                <Icon
                                    name={data.icon}
                                    size={22}
                                    strokeWidth={1.6}
                                />
                            </span>
                        </div>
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
                        <Button variant="secondary" href="/admin/activities">
                            Cancel
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
