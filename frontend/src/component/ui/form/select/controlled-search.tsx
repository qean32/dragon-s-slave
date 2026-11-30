import { cn } from '@/lib/func';

interface Props {
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
    className?: string;
}

export const ControlledSearch: React.FC<Props> = ({ setValue, value, className }) => {
    return (
        <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Поиск..."
            className={cn(
                'w-full rounded-lg border border-transparent bg-darkness px-3 py-2 text-sm',
                'text-dragon-text-primary placeholder:text-dragon-text-secondary',
                'outline-none transition-colors focus:border-dragon-magic',
                'sm:px-3.5 sm:py-2.5 2xl:text-base',
                className,
            )}
            onClick={(e) => e.stopPropagation()}
        />
    );
};
