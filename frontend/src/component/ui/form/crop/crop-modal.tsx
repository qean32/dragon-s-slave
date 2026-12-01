import { useCallback, useState } from 'react';
import Cropper from 'react-easy-crop';
import { Button } from '@/component/ui';
import { getCroppedImg } from '@/lib/func';

interface Props {
    blob: string;
    onCropped: (file: File) => void;
    onCancel: () => void;
    aspect?: number;
}

const DEFAULT_CROP = { x: 0, y: 0 };
const ZOOM_CHANGE = 0.1;
const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export const CropModal = ({ blob, onCropped, onCancel, aspect = 2 / 3 }: Props) => {
    const [crop, setCrop] = useState(DEFAULT_CROP);
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<{
        x: number;
        y: number;
        width: number;
        height: number;
    } | null>(null);

    const onCropComplete = useCallback((_: unknown, pixels: typeof croppedAreaPixels) => {
        setCroppedAreaPixels(pixels);
    }, []);

    const cropHandler = useCallback(async () => {
        if (!croppedAreaPixels) return;

        try {
            const blobUrl = await getCroppedImg(blob, croppedAreaPixels);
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
    }, [blob, croppedAreaPixels, onCropped, onCancel]);

    return (
        <div className="flex flex-col gap-4">
            <div className="relative h-[60vh] w-full overflow-hidden rounded-lg bg-black">
                <Cropper
                    image={blob}
                    crop={crop}
                    zoom={zoom}
                    aspect={aspect}
                    onCropChange={setCrop}
                    onCropComplete={onCropComplete}
                    onZoomChange={setZoom}
                />
            </div>

            <div className="flex items-center gap-3">
                <div className="flex gap-2">
                    <Button variant="ghost" onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_CHANGE))}>
                        −
                    </Button>
                    <Button variant="ghost" onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_CHANGE))}>
                        +
                    </Button>
                </div>
                <div className="ml-auto flex gap-2">
                    <Button variant="ghost" onClick={onCancel}>Отмена</Button>
                    <Button onClick={cropHandler} disabled={!croppedAreaPixels}>
                        Обрезать
                    </Button>
                </div>
            </div>
        </div>
    );
};
