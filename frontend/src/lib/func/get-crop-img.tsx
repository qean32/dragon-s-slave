function getRadianAngle(degreeValue: number) {
    return (degreeValue * Math.PI) / 180;
}

export async function getCroppedImg(
    image: HTMLImageElement,
    crop: { x: number; y: number; width: number; height: number },
    rotation = 0,
): Promise<string> {
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No 2d context');

    canvas.width = crop.width;
    canvas.height = crop.height;

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(getRadianAngle(rotation));
    ctx.translate(-canvas.width / 2, -canvas.height / 2);

    ctx.drawImage(
        image,
        crop.x * scaleX,
        crop.y * scaleY,
        crop.width * scaleX,
        crop.height * scaleY,
        0,
        0,
        crop.width,
        crop.height,
    );

    ctx.restore();

    return new Promise((resolve) => {
        canvas.toBlob((file) => {
            if (file) resolve(URL.createObjectURL(file));
        }, 'image/png');
    });
}
