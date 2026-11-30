import { cn } from '@/lib/func';
import type { relatedType } from '@/model';

interface Props {
    data: relatedType;
    variant?: 'grid' | 'slider';
    className?: string;
}

const SPARE = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAfP8eVFZ36a-UAn2_4lvtMlNErRUxJCFzUj4guck433nXWKMptf5uavY&s=10';

export const Card = ({ data, variant = 'grid', className }: Props) => {
    const { title, subtitle, image } = mapEntity(data);

    return (
        <div
            className={cn(
                'group cursor-pointer',
                variant === 'grid' && 'w-full',
                variant === 'slider' && 'w-36 shrink-0 snap-start sm:w-40 xl:w-44 2xl:w-48',
                className,
            )}
        >
            <div className="relative mb-2 aspect-2/3 w-full overflow-hidden rounded-xl bg-dark-card">
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-101"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-smoke-muted">
                        Нет изображения
                    </div>
                )}
            </div>

            <h3 className="line-clamp-2 text-sm font-medium leading-tight text-smoke transition-colors group-hover:text-magic-light md:text-base">
                {title}
            </h3>

            {subtitle && (
                <p className="mt-1 line-clamp-1 text-xs text-smoke-muted md:text-sm">
                    {subtitle}
                </p>
            )}
        </div>
    );
};

function mapEntity(data: relatedType): {
    title: string;
    subtitle?: string;
    image: string;
} {
    if ('otherNames' in data) {
        return {
            title: data.name,
            subtitle: data.otherNames[0],
            image: data.gallery[0] ?? SPARE,
        };
    }

    if (!('gallery' in data)) {
        return {
            title: data.name,
            subtitle: undefined,
            image: SPARE,
        };
    }

    return {
        title: data.name,
        subtitle: undefined,
        image: data.gallery[0] ?? SPARE,
    };
}
