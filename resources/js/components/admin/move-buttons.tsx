import { router } from '@inertiajs/react';
import Icon from '@/components/site/icon';
import Button from '@/components/ui/button';

type Props = {
    /** POST endpoint that takes { direction: 'up' | 'down' }. */
    url: string;
    label: string;
    isFirst: boolean;
    isLast: boolean;
};

export default function MoveButtons({ url, label, isFirst, isLast }: Props) {
    const move = (direction: 'up' | 'down') =>
        router.post(
            url,
            { direction },
            { preserveScroll: true, preserveState: true },
        );

    return (
        <div className="flex gap-1">
            <Button
                variant="ghost"
                size="icon"
                disabled={isFirst}
                onClick={() => move('up')}
            >
                <Icon name="chevron-up" size={18} />
                <span className="sr-only">Move up: {label}</span>
            </Button>
            <Button
                variant="ghost"
                size="icon"
                disabled={isLast}
                onClick={() => move('down')}
            >
                <Icon name="chevron-down" size={18} />
                <span className="sr-only">Move down: {label}</span>
            </Button>
        </div>
    );
}
