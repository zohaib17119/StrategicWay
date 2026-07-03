import { AzureBlobStorage } from "src/Services/azureBlobStorage.service";
import { IAudioAttachmentData, IVideoAttachmentData } from "src/types";

const uploadToS3 = async (
  file,
  path?: any
): Promise<{ data: { source: string } }> => {
  const blobPath = path ?? `s3Service/${new Date().getTime()}_${file?.name}`;
  const azureBlobRes = await AzureBlobStorage.upload(
    Boolean(file?.length) ? file : [file],
    "business-public",
    blobPath
  );

  return { data: { source: azureBlobRes?.[0]?.url } };
};

const uploadMultipleAttachmentsToServer = async (
  uploadAttachments: any[],
  baseFilePath: string
): Promise<IVideoAttachmentData[] | IAudioAttachmentData[]> => {
  const attachments: any[] = [];

  const results = await Promise.allSettled(
    uploadAttachments.map(async (attachment: any) => {
      try {
        // Remove unnecessary properties
        delete attachment?.id;

        // Create a unique file path for each attachment
        const filePath = `${baseFilePath}/${Date.now()}-${attachment.name}`;

        // Upload to S3
        const uploadedAsset = await uploadToS3(attachment, filePath).then(
          (res) => res.data.source
        );

        // Return the attachment info for successful uploads
        return {
          name: attachment.name,
          url: uploadedAsset,
        };
      } catch (error) {
        console.error(`Failed to upload ${attachment?.name}:`, error);
        throw error;  // Re-throw to be caught by allSettled
      }
    })
  );

  // Process each settled result
  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      attachments.push(result.value);
    } else {
      console.error(`Error in uploading attachment #${index + 1}:`, result.reason);
    }
  });

  return attachments;
};


export { uploadToS3, uploadMultipleAttachmentsToServer };


