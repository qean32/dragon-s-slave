import { cn } from '@/lib/func';

interface Props {
    children: React.ReactNode;
    className?: string;
}

export const FormSectionTitle = ({ children, className }: Props) => (
    <div className={cn('flex items-center gap-2', className)}>
        <span className="h-1 w-4 rounded-full bg-dragon-magic" aria-hidden />
        <h2 className="text-xs font-bold uppercase tracking-wider text-smoke-muted">
            {children}
        </h2>
    </div>
);
