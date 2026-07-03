import { audioTypes, videoTypes, sheetsTypes, imageTypes, pdfTypes } from "src/utils/fileextenions";
const sheetIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
const docsIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const mp4Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp4Icon.png";
const mp3Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp3Icon.png";
const pdfIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/PDF2.png'

export const GetFileType = (extension, fileUrl) => {
    if (imageTypes.includes(extension)) {
        return fileUrl;
    } else if (audioTypes.includes(extension)) {
        return mp3Icon;
    } else if (videoTypes.includes(extension)) {
        return mp4Icon;
    } else if (sheetsTypes.includes(extension)) {
        return sheetIcon;
    } else if (pdfTypes.includes(extension)) {
        return pdfIcon;
    } else {
        return docsIcon;
    }
}