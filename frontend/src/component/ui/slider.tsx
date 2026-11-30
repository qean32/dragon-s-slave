import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/func';

interface Props {
    title: string;
    children: React.ReactNode;
    className?: string;
}

export const Slider = ({ title, children, className }: Props) => {
    const sliderRef = useRef<HTMLDivElement>(null);
    const [canLeft, setCanLeft] = useState(false);
    const [canRight, setCanRight] = useState(false);

    const updateArrows = useCallback(() => {
        const el = sliderRef.current;
        if (!el) return;
        const { scrollLeft, scrollWidth, clientWidth } = el;
        // допуск 1px из-за дробных пикселей
        setCanLeft(scrollLeft > 1);
        setCanRight(scrollLeft + clientWidth < scrollWidth - 1);
    }, []);

    useEffect(() => {
        const el = sliderRef.current;
        if (!el) return;

        updateArrows();
        el.addEventListener('scroll', updateArrows, { passive: true });

        const ro = new ResizeObserver(updateArrows);
        ro.observe(el);

        return () => {
            el.removeEventListener('scroll', updateArrows);
            ro.disconnect();
        };
    }, [updateArrows, children]);

    const scroll = (direction: 'left' | 'right') => {
        const el = sliderRef.current;
        if (!el) return;
        const scrollAmount = el.clientWidth * 0.8;
        el.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth',
        });
    };

    const showArrows = canLeft || canRight;

    return (
        <section className={cn('mt-4 w-full min-w-0', className)}>
            <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-white sm:text-xl">{title}</h2>

                {showArrows && (
                    <div className="flex shrink-0 gap-2">
                        <button
                            onClick={() => scroll('left')}
                            aria-label="Назад"
                            disabled={!canLeft}
                            className={cn(
                                'flex h-8 w-8 items-center justify-center rounded-full border border-smoke-border bg-dark-card text-smoke transition-colors hover:bg-dark-hover',
                                'disabled:pointer-events-none disabled:opacity-40',
                            )}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            aria-label="Вперёд"
                            disabled={!canRight}
                            className={cn(
                                'flex h-8 w-8 items-center justify-center rounded-full border border-smoke-border bg-dark-card text-smoke transition-colors hover:bg-dark-hover',
                                'disabled:pointer-events-none disabled:opacity-40',
                            )}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                        </button>
                    </div>
                )}
            </div>

            <div
                ref={sliderRef}
                className="flex w-full max-w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none"
            >
                {children}
            </div>
        </section>
    );
};
