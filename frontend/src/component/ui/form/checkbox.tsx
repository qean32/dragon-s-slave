import { cn } from '@/lib/func';
import React, { useId } from 'react';

interface CheckboxProps extends React.ComponentProps<'input'> {
    title: string;
    className?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
    title,
    className,
    id: idProp,
    disabled,
    ...rest
}) => {
    const id = useId();

    return (
        <div className={cn('flex cursor-pointer items-start gap-2', disabled && 'cursor-not-allowed opacity-50', className)}>
            <input
                id={id}
                type="checkbox"
                className="checkbox-pop peer sr-only"
                disabled={disabled}
                {...rest}
            />
            <label
                htmlFor={id}
                className="flex cursor-pointer select-none items-start gap-2 text-[11px] text-justify sm:text-xs 2xl:text-sm"
            >
                <span className="checkbox-pop-label-span mt-0.5 shrink-0" />
                <span className="min-w-0 flex-1">{title}</span>
            </label>
        </div>
    );
};
