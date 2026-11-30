import * as React from 'react';
import { cn } from '@/lib/func';

interface Props {
    images: string[];
    className?: string;
}

export const ImageGallery = ({ images, className }: Props) => {
    const [activeIdx, setActiveIdx] = React.useState(0);

    return (
        <div className={cn('flex flex-col gap-3', className)}>
            <div className="relative aspect-3/4 w-full max-h-[60vh] overflow-hidden rounded-2xl border border-smoke-border bg-dark-card sm:aspect-2/3 lg:max-h-[70vh] 2xl:max-h-140">
                <img
                    src={images[activeIdx]}
                    alt="Character"
                    className="h-full w-full object-cover transition-opacity duration-300"
                />
            </div>

            {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-width:none">
                    {images.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIdx(idx)}
                            className={cn(
                                'relative h-14 w-10 shrink-0 overflow-hidden rounded-md border-2 transition-colors sm:h-16 sm:w-12',
                                activeIdx === idx ? 'border-magic' : 'border-transparent opacity-60 hover:opacity-100',
                            )}
                        >
                            <img src={img} alt="" className="h-full w-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
