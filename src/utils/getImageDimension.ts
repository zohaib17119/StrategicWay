import { IImageDimension } from "src/types/global";

const getImageDimension = (file) => {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const image = new Image();
            // @ts-ignore //src error
            image.src = e.target.result;
            image.onload = () => {
                const dimensions: IImageDimension = {
                    width: image.width,
                    height: image.height,
                };
                resolve(dimensions);
            };
        };
        reader.readAsDataURL(file);
    });
}

export { getImageDimension }