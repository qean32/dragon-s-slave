import { cn } from '@/lib/func';
import { useFormContext } from 'react-hook-form';

interface Props {
    name?: string;
    placeholder?: string;
    className?: string;
}

export const Search: React.FC<Props> = ({
    name = 'search',
    placeholder = 'Поиск...',
    className,
}) => {
    const { register } = useFormContext();

    return (
        <input
            {...register(name)}
            type="text"
            placeholder={placeholder}
            className={cn(
                'w-full rounded-lg border border-transparent bg-dark-primary px-3 py-2 text-sm',
                'text-dragon-text-primary placeholder:text-dragon-text-secondary',
                'outline-none transition-colors focus:border-dragon-magic',
                className,
            )}
            onClick={(e) => e.stopPropagation()}
        />
    );
};
