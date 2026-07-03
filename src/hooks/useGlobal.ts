import { useAppSelector } from "src/store";

type ImageCacheStatus = "Valid" | "inValid" | "notLoaded";

export const useImageCacheStatus = (imageSrc?: string | null): ImageCacheStatus => {
  const images = useAppSelector((state) => state.global.loadedImages);

  if (!imageSrc) return "inValid";

  const cached = images?.[imageSrc];
  if (cached === true) return "Valid";
  if (cached === false) return "inValid";

  return "notLoaded";
};