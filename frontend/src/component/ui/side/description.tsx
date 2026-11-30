import { cn } from '@/lib/func';
import { Title } from '../title';

interface Props {
    title?: string;
    description?: string;
    className?: string;
}

export const Description = ({
    title = 'Описание',
    description,
    className,
}: Props) => {
    if (!description) return null;

    return (
        <section className={cn(className)}>
            <Title children={title} className='mb-3 text-xl font-bold text-white' />
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-smoke-dark">
                {description}
            </p>
        </section>
    );
};
