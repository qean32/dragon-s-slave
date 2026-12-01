import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { blobFile } from '@/lib/func';

interface Options {
    name: string;
    max?: number;
}

export const useGallery = ({ name, max = 20 }: Options) => {
    const { formState: { errors }, watch, setValue } = useFormContext();

    const images = (watch(name) as string[] | undefined) ?? [];
    const inputRef = React.useRef<HTMLInputElement>(null);

    const [dragOver, setDragOver] = React.useState(false);
    const [reading, setReading] = React.useState(false);
    const [removing, setRemoving] = React.useState<Set<string>>(new Set());

    const error = errors[name]?.message as string | undefined;

    const addImages = React.useCallback(
        async (files: FileList | File[]) => {
            const list = Array.from(files).filter((f) => f.type.startsWith('image/'));
            if (!list.length) return;

            const remaining = max - images.length;
            const toAdd = list.slice(0, Math.max(0, remaining));
            if (!toAdd.length) return;

            setReading(true);
            try {
                const dataUrls = await Promise.all(toAdd.map(blobFile));
                setValue(name, [...images, ...dataUrls], {
                    shouldValidate: true,
                    shouldDirty: true,
                });
            } finally {
                setReading(false);
            }
        },
        [images, max, name, setValue],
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
        (url: string) => {
            setRemoving((prev) => new Set(prev).add(url));
            window.setTimeout(() => {
                setValue(
                    name,
                    images.filter((i) => i !== url),
                    { shouldValidate: true, shouldDirty: true },
                );
                setRemoving((prev) => {
                    const next = new Set(prev);
                    next.delete(url);
                    return next;
                });
            }, 200);
        },
        [images, name, setValue],
    );

    return {
        images,
        error,
        inputRef,
        dragOver,
        reading,
        removing,
        max,
        setDragOver,
        handleFiles,
        handleDrop,
        remove,
    };
};
