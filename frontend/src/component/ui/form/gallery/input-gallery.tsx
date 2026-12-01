import * as React from 'react';
import { cn } from '@/lib/func';
import { useGallery } from '@/lib/hook';
import { GalleryDropzone } from './gallery-dropzone';
import { GalleryPreview } from './gallery-preview';
import { Title } from '../../title';

interface Props {
    name: string;
    title?: string;
    className?: string;
    max?: number;
    accept?: string;
}

export const GalleryInput: React.FC<Props> = ({
    name,
    title = 'Галерея',
    className,
    max = 10,
    accept = 'image/*',
}) => {
    const {
        files,
        previews,
        error,
        inputRef,
        dragOver,
        removing,
        setDragOver,
        handleFiles,
        handleDrop,
        remove,
    } = useGallery({ name, max });

    return (
        <div className={cn('flex flex-col gap-3', className)}>
            {title && <Title children={title} size="xs" />}

            <GalleryDropzone
                inputRef={inputRef}
                accept={accept}
                count={files.length}
                max={max}
                dragOver={dragOver}
                reading={false}
                hasError={!!error}
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onPick={() => inputRef.current?.click()}
                onChange={handleFiles}
            />

            <GalleryPreview previews={previews} removing={removing} onRemove={remove} />

            <p className="min-h-5 text-xs text-dragon transition-colors">{error ?? ' '}</p>
        </div>
    );
};
