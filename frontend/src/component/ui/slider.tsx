import { useRef } from "react";
import { cn } from "@/lib/func";

interface Props {
    title: string;
    children: React.ReactNode;
    className?: string;
}

export const Slider = ({ title, children, className }: Props) => {
    const sliderRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (sliderRef.current) {
            const { current } = sliderRef;
            const scrollAmount = current.clientWidth * 0.8;
            current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section className={cn("mt-4 w-full min-w-0", className)}>
            <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-white sm:text-xl">{title}</h2>
                <div className="flex shrink-0 gap-2">
                    <button
                        onClick={() => scroll('left')}
                        aria-label="Назад"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-smoke-border bg-dark-card text-smoke transition-colors hover:bg-dark-hover"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        aria-label="Вперёд"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-smoke-border bg-dark-card text-smoke transition-colors hover:bg-dark-hover"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                    </button>
                </div>
            </div>

            <div
                ref={sliderRef}
                className="flex w-full max-w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-width:none"
            >
                {children}
            </div>
        </section>
    );
};
