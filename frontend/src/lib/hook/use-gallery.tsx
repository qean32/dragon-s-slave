import * as React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';

interface Options {
    name: string;
    max?: number;
}

export const useGallery = ({ name, max = 20 }: Options) => {
    const { formState: { errors }, control, setValue } = useFormContext();

    const watched = useWatch({ control, name }) as File[] | undefined;
    const files = React.useMemo(() => watched ?? [], [watched]);

    const inputRef = React.useRef<HTMLInputElement>(null);

    const [dragOver, setDragOver] = React.useState(false);
    const [removing, setRemoving] = React.useState<Set<number>>(new Set());
    const [previews, setPreviews] = React.useState<string[]>([]);

    const error = errors[name]?.message as string | undefined;

    React.useEffect(() => {
        const urls = files.map((f) => URL.createObjectURL(f));
        setPreviews(urls);
        return () => urls.forEach((u) => URL.revokeObjectURL(u));
    }, [files]);

    const addImages = React.useCallback(
        (list: FileList | File[]) => {
            const arr = Array.from(list).filter((f) => f.type.startsWith('image/'));
            if (!arr.length) return;

            const remaining = max - files.length;
            const toAdd = arr.slice(0, Math.max(0, remaining));
            if (!toAdd.length) return;

            setValue(name, [...files, ...toAdd], {
                shouldValidate: true,
                shouldDirty: true,
            });
        },
        [files, max, name, setValue],
    );

    const handleFiles = React.useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files) addImages(e.target.files);
            e.target.value = '';
        },
        [addImages],
    );

    const handleDrop = React.useCallback(
        (e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            setDragOver(false);
            if (e.dataTransfer.files) addImages(e.dataTransfer.files);
        },
        [addImages],
    );

    const remove = React.useCallback(
        (idx: number) => {
            setRemoving((prev) => new Set(prev).add(idx));
            window.setTimeout(() => {
                setValue(
                    name,
                    files.filter((_, i) => i !== idx),
                    { shouldValidate: true, shouldDirty: true },
                );
                setRemoving((prev) => {
                    const next = new Set(prev);
                    next.delete(idx);
                    return next;
                });
            }, 200);
        },
        [files, name, setValue],
    );

    return {
        files,
        previews,
        error,
        inputRef,
        dragOver,
        removing,
        max,
        setDragOver,
        handleFiles,
        handleDrop,
        remove,
    };
};
