import { AzureBlobStorage } from "src/Services/azureBlobStorage.service";

const uploadToCloudinary = async (file, path?: any): Promise<{ url: string }> => {
  const blobPath = path ?? `cloudinaryService/${new Date().getTime()}_${file?.name}`
  const azureBlobRes = await AzureBlobStorage.upload(
    Boolean(file?.length) ? file : [file],
    "business-public",
    blobPath
  );

  return { url: azureBlobRes?.[0]?.url };
};

export default uploadToCloudinary;
