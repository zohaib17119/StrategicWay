import { BlobServiceClient } from "@azure/storage-blob";

const connectionString =
  "https://stgstretegic.blob.core.windows.net/?sv=2022-11-02&ss=bfqt&srt=sco&sp=rwdlacupiytfx&se=2033-12-31T18:07:51Z&st=2023-12-16T10:07:51Z&spr=https&sig=xL3jiZP%2FxkhcWBRC6ZLv7SZSNCW4pRpxSUnnHvBJyrg%3D";

const blobServiceClient = new BlobServiceClient(connectionString);

// Function to upload an array of files to Azure Blob Storage
export const AzureBlobStorage = {
  upload: async (
    files: File[],
    containerName: "business-public",
    path: string
  ) => {
    // Get a reference to a container
    const containerClient = blobServiceClient.getContainerClient(containerName);

    let returnFiles = [];
    const filesArr = Array.from(files);

    for (const file of filesArr) {
      // Create a unique name for the blob
      const blobName = path;
      // Get a block blob client
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);
      try {
        // Upload the file to Azure Blob Storage
        await blockBlobClient.uploadBrowserData(file);
        returnFiles.push({
          url: blockBlobClient.url,
          blobName: blobName,
          fileName: file.name,
          filetype: file?.type?.split("/")[0],
          success: true,
          message: `File "${file.name}" uploaded successfully.`,
        });
      } catch (error) {
        returnFiles.push({
          blobName: blobName,
          fileName: file.name,
          success: false,
          message: `Error uploading file "${file.name}": ${error.message}`,
        });
      }
    }
    return returnFiles;
  },

  deleteFile: async (
    containerName: "business-public" = "business-public",
    path: string
  ) => {
    try {
      const containerClient =
        blobServiceClient.getContainerClient(containerName);
      const blockBlobClient = containerClient.getBlockBlobClient(path);
      return await blockBlobClient.deleteIfExists();
    } catch (error) {
      console.log("Error deleting file  ", error);
    }
  },
};
