import Icon from '@/components/site/icon';
import Button from '@/components/ui/button';

type Props = {
    label: string;
    editUrl?: string;
    viewUrl?: string;
    onDelete?: () => void;
};

/** Edit / view on site / delete icon buttons for a table row. */
export default function RowActions({
    label,
    editUrl,
    viewUrl,
    onDelete,
}: Props) {
    return (
        <div className="flex justify-end gap-1">
            {editUrl && (
                <Button variant="ghost" size="icon" href={editUrl}>
                    <Icon name="edit" size={18} />
                    <span className="sr-only">Edit: {label}</span>
                </Button>
            )}
            {viewUrl && (
                <Button
                    variant="ghost"
                    size="icon"
                    href={viewUrl}
                    external
                    target="_blank"
                    rel="noopener"
                >
                    <Icon name="external" size={18} />
                    <span className="sr-only">
                        View on site: {label} (opens in a new tab)
                    </span>
                </Button>
            )}
            {onDelete && (
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onDelete}
                    className="text-danger"
                >
                    <Icon name="trash" size={18} />
                    <span className="sr-only">Delete: {label}</span>
                </Button>
            )}
        </div>
    );
}
