import React from 'react';
import { cn } from '@/lib/func';
import { LogoIcon } from '@/assets/icon';

interface Props {
    className?: string;
    title: string;
}

export const NoFindData: React.FC<Props> = ({ className, title }) => {
    return (
        <div
            className={cn(
                'flex flex-1 flex-col items-center justify-center gap-8',
                className,
            )}
        >
            <LogoIcon />
            <p className="text-sm font-medium text-smoke-muted">{title}</p>
        </div>
    );
};
