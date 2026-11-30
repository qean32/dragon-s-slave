import { cn } from '@/lib/func';

interface Props extends React.ComponentProps<"button"> {
    children: React.ReactNode;
    className?: string;
}

export const HiddenButton = ({ children, className, ...rest }: Props) => (
    <button
        type="button"
        {...rest}
        className={cn(
            'text-sm text-dragon transition-colors cursor-pointer',
            'hover:text-dragon-light disabled:opacity-50 disabled:cursor-not-allowed',
            className,
        )}
    >
        {children}
    </button>
);
