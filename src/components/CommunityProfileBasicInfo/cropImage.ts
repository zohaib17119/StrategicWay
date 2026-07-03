
const createImage = (url: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', (error) => reject(error));
    image.setAttribute('crossOrigin', 'anonymous');
    image.src = url;
  });

function getRadianAngle(degreeValue: number) {
  return (degreeValue * Math.PI) / 180;
}

function rotateSize(width: number, height: number, rotation: number) {
  const rotRad = getRadianAngle(rotation);

  return {
    width:
      Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
    height:
      Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
  };
}

export default async function getCroppedImg(
  imageSrc: string,
  pixelCrop: any,
  rotation = 0,
  flip = { horizontal: false, vertical: false },
  cropShape?: 'rectangle' | 'circle'
): Promise<Blob | null> {
  const image = await createImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return null;
  }

  const rotRad = getRadianAngle(rotation);

  const { width: bBoxWidth, height: bBoxHeight } = rotateSize(
    image.width,
    image.height,
    rotation
  );

  canvas.width = bBoxWidth;
  canvas.height = bBoxHeight;

  ctx.translate(bBoxWidth / 2, bBoxHeight / 2);
  ctx.rotate(rotRad);
  ctx.scale(flip.horizontal ? -1 : 1, flip.vertical ? -1 : 1);
  ctx.translate(-image.width / 2, -image.height / 2);

  ctx.drawImage(image, 0, 0);

  const croppedCanvas = document.createElement('canvas');
  const croppedCtx = croppedCanvas.getContext('2d');

  if (!croppedCtx) {
    return null;
  }

  if (cropShape === 'circle') {
    // Center the cropped area
    const cropCenterX = pixelCrop.x + pixelCrop.width / 2;
    const cropCenterY = pixelCrop.y + pixelCrop.height / 2;
    const cropSize = Math.min(pixelCrop.width, pixelCrop.height);

    croppedCanvas.width = cropSize;
    croppedCanvas.height = cropSize;

    croppedCtx.beginPath();
    croppedCtx.arc(
      croppedCanvas.width / 2,
      croppedCanvas.height / 2,
      cropSize / 2,
      0,
      2 * Math.PI
    );
    croppedCtx.clip();

    // Calculate the source rectangle to center the cropped area
    const sourceRect = {
      x: cropCenterX - cropSize / 2,
      y: cropCenterY - cropSize / 2,
      width: cropSize,
      height: cropSize,
    };

    croppedCtx.drawImage(
      canvas,
      sourceRect.x,
      sourceRect.y,
      sourceRect.width,
      sourceRect.height,
      0,
      0,
      cropSize,
      cropSize
    );
  } else {
    // Use a rectangular path for the cropping area
    croppedCanvas.width = pixelCrop.width;
    croppedCanvas.height = pixelCrop.height;
    croppedCtx.drawImage(
      canvas,
      pixelCrop.x,
      pixelCrop.y,
      pixelCrop.width,
      pixelCrop.height,
      0,
      0,
      croppedCanvas.width,
      croppedCanvas.height
    );
  }

  return new Promise((resolve) => {
    croppedCanvas.toBlob((blob) => {
      resolve(blob);
    }, 'image/jpeg');
  });
}
