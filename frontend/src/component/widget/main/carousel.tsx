import React from 'react';

const IMAGES = [
    'https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg',
    'https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg',
    'https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg',
    'https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg',
    'https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg',
    'https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg',
    'https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg',
    'https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg',
];

interface Props {
    className?: string;
}

export const Carousel: React.FC<Props> = ({ className }) => (
    <div className={`overflow-hidden ${className ?? ''}`}>
        <div className="w-[200%] carousel py-4 bg-dark">
            {[0, 1].map((row) => (
                <div
                    key={row}
                    className="flex h-28 w-full shrink-0 items-center gap-3 px-3 sm:h-35 sm:gap-4 sm:px-4"
                >
                    {IMAGES.map((src, i) => (
                        <img
                            key={`${row}-${i}`}
                            src={src}
                            alt=""
                            className="h-full w-40 shrink-0 rounded-sm bg-border-hover object-cover sm:w-52 lg:w-64"
                        />
                    ))}
                </div>
            ))}
        </div>
    </div>
);
