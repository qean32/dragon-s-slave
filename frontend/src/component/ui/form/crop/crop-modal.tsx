import React, { useCallback, useState } from 'react';
import ReactCrop, { type Crop, type PixelCrop, centerCrop, makeAspectCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { Button } from '@/component/ui';
import { getCroppedImg } from '@/lib/func';

interface Props {
    blob: string;
    onCropped: (file: File) => void;
    onCancel: () => void;
    aspect?: number;
}

function centerAspectCrop(width: number, height: number, aspect: number): Crop {
    return centerCrop(
        makeAspectCrop({ unit: '%', width: 90 }, aspect, width, height),
        width,
        height,
    );
}

export const CropModal = ({ blob, onCropped, onCancel, aspect = 2 / 3 }: Props) => {
    const [crop, setCrop] = useState<Crop>();
    const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
    const imgRef = React.useRef<HTMLImageElement>(null);

    const onImageLoad = useCallback(
        (e: React.SyntheticEvent<HTMLImageElement>) => {
            const { width, height } = e.currentTarget;
            setCrop(centerAspectCrop(width, height, aspect));
        },
        [aspect],
    );

    const cropHandler = useCallback(async () => {
        if (!completedCrop || !imgRef.current) return;

        try {
            // getCroppedImg должен принимать { image, crop } — см. ниже
            const blobUrl = await getCroppedImg(imgRef.current, completedCrop);
            const res = await fetch(blobUrl);
            const file = new File([await res.blob()], 'cropped.png', {
                type: 'image/png',
            });
            URL.revokeObjectURL(blobUrl);
            onCropped(file);
        } catch (e) {
            console.error(e);
            onCancel();
        }
    }, [completedCrop, onCropped, onCancel]);

    return (
        <div className="flex flex-col gap-4">
            <div className="flex max-h-[60vh] w-full items-center justify-center overflow-hidden rounded-lg bg-black">
                {blob && (
                    <ReactCrop
                        crop={crop}
                        onChange={(_, percentCrop) => setCrop(percentCrop)}
                        onComplete={(c) => setCompletedCrop(c)}
                        aspect={aspect}
                        keepSelection
                    >
                        <img
                            ref={imgRef}
                            src={blob}
                            alt="Crop"
                            onLoad={onImageLoad}
                            className="max-h-[60vh] w-auto"
                        />
                    </ReactCrop>
                )}
            </div>

            <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={onCancel}>Отмена</Button>
                <Button onClick={cropHandler} disabled={!completedCrop?.width || !completedCrop?.height}>
                    Обрезать
                </Button>
            </div>
        </div>
    );
};
