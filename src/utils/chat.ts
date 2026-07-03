import moment from 'moment';

export function formatMessageTime(createdAt: number | string): string {
  const ts = Number(createdAt);
  if (!Number.isFinite(ts)) return '';  // handle invalid input

  const now = moment();
  const created = moment(ts);

  if (created.isSame(now, 'day')) {
    return created.format('h:mm A');
  }

  if (created.isSame(now.clone().subtract(1, 'day'), 'day')) {
    return 'Yesterday';
  }

  return created.format('D MMMM YYYY');
}


export function getMediaType(fileType: string): string {

  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg'];
  const videoExtensions = ['mp4', 'avi', 'mkv', 'mov', 'webm', 'mpeg'];
  const audioExtensions = ['mp3', 'wav', 'aac', 'flac', 'ogg', 'aiff', 'alac', 'wma', 'm4a'];

  if (imageExtensions.includes(fileType)) {
    return 'image';
  } else if (videoExtensions.includes(fileType)) {
    return 'video';
  } else if (audioExtensions.includes(fileType)) {
    return 'audio';
  } else {
    return 'unknown';
  }
}

export const getFileExtension = (file: { url: string, name: string }): string => {
  if (!file) return 'unknown';
  const urlPart = String(file?.url || '').split(/[#?]/)[0];
  const urlExt = urlPart.includes(".") ? urlPart.split(".").pop() : "";
  const nameExt = String(file?.name || '').split(".").pop();
  const normalizedUrlExt = (urlExt || "").trim().toLowerCase();
  const normalizedNameExt = (nameExt || "").trim().toLowerCase();
  if (normalizedUrlExt && normalizedUrlExt !== "blob") return normalizedUrlExt;
  if (normalizedNameExt) return normalizedNameExt;
  return 'unknown';
}


export const getAudioFileExtension = (file: { url: string, name: string }): string => {
  const fileInfo = file?.url ? String(file?.url)?.split(/[#?]/)[0].split(".").pop().trim().toLowerCase() : String(file?.name)?.split(".").pop().toLowerCase();
  return fileInfo
}
