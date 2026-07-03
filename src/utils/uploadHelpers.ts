import { BlobServiceClient } from "@azure/storage-blob";

const connectionString =
  import.meta.env.VITE_AZURE_BLOB_SAS_URL ||
  "https://stgstretegic.blob.core.windows.net/?sv=2022-11-02&ss=bfqt&srt=sco&sp=rwdlacupiytfx&se=2033-12-31T18:07:51Z&st=2023-12-16T10:07:51Z&spr=https&sig=xL3jiZP%2FxkhcWBRC6ZLv7SZSNCW4pRpxSUnnHvBJyrg%3D";

const DEFAULT_CONTAINER = "business-public";
const blobServiceClient = new BlobServiceClient(connectionString);

export const AzureBlobStorage = {
  upload: async (files: File[] | FileList, containerName = DEFAULT_CONTAINER, path: string) => {
    const containerClient = blobServiceClient.getContainerClient(containerName);
    const filesArr = Array.isArray(files) ? files : Array.from(files);
    const results: Array<{
      url?: string;
      blobName: string;
      fileName: string;
      filetype?: string;
      success: boolean;
      message: string;
    }> = [];

    for (const file of filesArr) {
      const blobName = path;
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);
      try {
        await blockBlobClient.uploadBrowserData(file);
        results.push({
          url: blockBlobClient.url,
          blobName,
          fileName: file.name,
          filetype: file.type?.split("/")?.[0],
          success: true,
          message: `File "${file.name}" uploaded successfully.`
        });
      } catch (error: any) {
        results.push({
          blobName,
          fileName: file.name,
          success: false,
          message: `Error uploading file "${file.name}": ${error?.message || String(error)}`
        });
      }
    }

    return results;
  }
};

const uploadToS3 = async (
  file: File | File[] | FileList,
  path?: string
): Promise<{ data: { source: string } }> => {
  const firstFile =
    Array.isArray(file)
      ? file[0]
      : (file as FileList)?.[0]
      ? (file as FileList)[0]
      : (file as File);

  const blobPath = path ?? `s3Service/${Date.now()}_${firstFile?.name || "file"}`;
  const azureBlobRes = await AzureBlobStorage.upload(
    Array.isArray(file) ? (file as File[]) : file instanceof FileList ? Array.from(file) : [file],
    DEFAULT_CONTAINER,
    blobPath
  );

  return { data: { source: azureBlobRes?.[0]?.url || "" } };
};

export const uploadMultipleAttachmentsToServer = async (
  uploadAttachments: File[],
  baseFilePath: string
): Promise<Array<{ name: string; url: string }>> => {
  const attachments: Array<{ name: string; url: string }> = [];

  const results = await Promise.allSettled(
    uploadAttachments.map(async (attachment: File) => {
      const filePath = `${baseFilePath}/${Date.now()}-${attachment.name}`;
      const uploadedAsset = await uploadToS3(attachment, filePath).then((res) => res.data.source);
      return { name: attachment.name, url: uploadedAsset };
    })
  );

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      attachments.push(result.value);
    } else {
      console.error(`Error uploading attachment #${index + 1}:`, result.reason);
    }
  });

  return attachments;
};
