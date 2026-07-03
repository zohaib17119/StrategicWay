// Utility to convert file to base64
export const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const reader: any = new FileReader();
        reader.onload = () => {
            const base64 = reader.result.split(',')[1]; // Remove data:... prefix
            resolve({
                name: file.name,
                mimeType: file.type,
                base64: base64
            });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};


export const normalizeExtension = (ext: string): string => {
    switch (ext) {
        case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        case "application/vndopenxmlformats-officedocumentwordprocessingmldocument":
            return "docx";
        case "application/msword":
            return "doc";
        case "application/pdf":
            return "pdf";
        case "text/html":
            return "html";
        case "text/plain":
            return "txt";
        default:
            return ext.replace(".", "");
    }
};
// Add this helper function at the top of CreateFromTaskCanvas component
export const isImageFile = (att: any): boolean => {
  if (!att) return false;
  
  // Check mimeType
  if (att.mimeType && typeof att.mimeType === "string" && att.mimeType.startsWith("image/")) {
    return true;
  }
  
  // Check type property
  if (att.type && typeof att.type === "string" && att.type.startsWith("image/")) {
    return true;
  }
  
  // Check file extension as fallback
  const fileName = att.name || att.url || "";
  return /\.(png|jpg|jpeg|gif|bmp|webp)$/i.test(fileName);
};
// src/utils/file.ts

export const getFileExtension = (fileName: string): string => {
  if (!fileName) return '';
  const parts = fileName.toLowerCase().split('.');
  return parts.length > 1 ? parts[parts.length - 1] : '';
};

export const getFileIcon = (file: any): string => {
  const ext = file.fileExtension || getFileExtension(file.name || '');
  
  const fileTypeMap: { [key: string]: string } = {
    // Documents
    'pdf': '📄',
    'doc': '📝',
    'docx': '📝',
    'txt': '📝',
    // Spreadsheets
    'xls': '📊',
    'xlsx': '📊',
    'csv': '📊',
    // Presentations
    'ppt': '📽️',
    'pptx': '📽️',
    // Archives
    'zip': '🗜️',
    'rar': '🗜️',
    '7z': '🗜️',
    // Other
    'json': '{ }',
    'xml': '< >',
  };
  
  return fileTypeMap[ext.toLowerCase()] || '📎';
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};
