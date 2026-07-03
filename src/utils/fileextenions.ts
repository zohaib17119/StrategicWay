export const imageExtenions = [
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".svg",
  ".jfif",
  ".pjpeg",
  ".pjp",
  ".apng",
  ".gif",

];
export const audioExtenions = [
  ".mp3",
  ".m4a",
  ".flac",
  ".wav",
  ".wma",
  ".aac",
  ".ogg",
];
export const videoExtenions = [
  ".mp4",
  ".webm",
  ".mpg",
  ".mp2",
  ".mpeg",
  ".mp2",
  ".mpv",
  ".ogg",
  ".m4p",
  ".m4v",
];
export const docsExtenions = [".docx", ".doc", ".odt", ".html", ".htm"];
export const sheetsExtenions = [".xls", ".xlsx", ".csv"];
export const presentationExtenions = [".ppt", ".pptx"];
export const pdfExtenions = [".pdf"];
export const fileExtenions = [".txt", ".csv", ".xls", ".xlsx"];

export const imageTypes = [
  "png",
  "jpg",
  "jpeg",
  "webp",
  "svg",
  "jfif",
  "pjpeg",
  "pjp",
  "apng",
  "gif"
];
export const audioTypes = ["mp3", "m4a", "flac", "wav", "wma", "aac", "ogg"];
export const videoTypes = [
  "mp4",
  "webm",
  "mpg",
  "mp2",
  "mpeg",
  "mp2",
  "mpv",
  "ogg",
  "m4p",
  "m4v",
];
export const sheetsTypes = ["xls", "xlsx"];
export const pdfTypes = ["pdf"];
export const alldocumentExtensions = [".pdf", ".doc", ".docx", ".txt", ".xlsx", ".docx", ".doc", ".odt", ".html", ".htm"];

export const checkValidAllowedFileType = (e: React.ChangeEvent<HTMLInputElement>, allowedType: string) => {
  const files = e.target.files;
  const invalidFiles = [...files].filter(file => file.type !== allowedType);
  if (invalidFiles.length > 0) {
    e.target.value = "";
    return false;
  } else {
    return true;
  }
}
