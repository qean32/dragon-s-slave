import { cn } from '@/lib/func';

interface StatItem {
    label: string;
    value: number | string;
}

interface Props {
    items: StatItem[];
    className?: string;
}

export const ProfileStats = ({ items, className }: Props) => (
    <div
        className={cn(
            'flex flex-wrap items-center gap-x-6 gap-y-2 text-sm',
            className,
        )}
    >
        {items.map((item) => (
            <span key={item.label} className="text-text-secondary">
                <span className="font-semibold text-text-primary">
                    {typeof item.value === 'number'
                        ? item.value.toLocaleString('ru-RU')
                        : item.value}
                </span>{' '}
                {item.label}
            </span>
        ))}
    </div>
);