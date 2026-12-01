import React, { useId } from 'react';
import { cn } from '@/lib/func';
import { useFormContext, useFormState } from 'react-hook-form';

interface Props extends React.ComponentProps<'input'> {
    title?: string;
    name: string;
}

export const TextInput: React.FC<Props> = ({ className, title, name, id: idProp, ...rest }: Props) => {
    const id = useId();
    const { register, control } = useFormContext();
    const { errors } = useFormState({ control });

    const textError = errors[name]?.message as string | undefined;

    return (
        <div className={cn('relative flex flex-col gap-1', className)}>
            {title && (
                <label
                    htmlFor={id}
                    className="mb-0.5 text-sm font-semibold tracking-wide text-dragon-text-secondary sm:text-[14px]"
                >
                    {title}
                </label>
            )}

            <input
                {...rest}
                {...register(name)}
                id={id}
                placeholder={rest.placeholder ?? ''}
                aria-invalid={!!textError}
                aria-describedby={textError ? `${id}-error` : undefined}
                className={cn(
                    'w-full rounded-md px-3 py-2 text-sm outline-1 transition-colors',
                    textError
                        ? 'outline-dragon'
                        : 'outline-platinum/50 focus:outline-dragon',
                )}
            />

            <div className="min-h-5">
                <p
                    id={`${id}-error`}
                    className="text-xs text-dragon"
                    role={textError ? 'alert' : undefined}
                >
                    {textError ?? ' '}
                </p>
            </div>
        </div>
    );
}

TextInput.displayName = 'TextInput';
