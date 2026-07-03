import { AzureBlobStorage as StorageService } from "./azureBlobStorage.service";

export const FileStorage = {
  userProfileUpload: async (file: File, businessId: string, userId: string) => {
    const result = await StorageService.upload(
      [file],
      "business-public",
      `business/${businessId}/user/${userId}/profile`
    );
    return result;
  },

  userProfileGet: (businessId: string, userId: string) => {
    return `https://stgstretegic.blob.core.windows.net/business-public/business/${businessId}/user/${userId}/profile?`;
  },

  userProfileDelete: async (businessId: string, userId: string) => {
    return await StorageService.deleteFile(
      "business-public",
      `business/${businessId}/user/${userId}/profile`
    );
  },

  userCoverPhotoUpload: async (file: File, businessId: string, userId: string) => {
    const result = await StorageService.upload(
      [file],
      "business-public",
      `business/${businessId}/user/${userId}/cover`
    );
    return result;
  },

  userCoverPhotoGet: (businessId: string, userId: string) => {
    return `https://stgstretegic.blob.core.windows.net/business-public/business/${businessId}/user/${userId}/cover?`;
  },

  userCoverPhotoDelete: async (businessId: string, userId: string) => {
    return await StorageService.deleteFile(
      "business-public",
      `business/${businessId}/user/${userId}/cover`
    );
  },

  workspaceProfileUpload: async (
    file: File,
    businessId: string,
    workspaceId: string
  ) => {
    const result = await StorageService.upload(
      [file],
      "business-public",
      `business/${businessId}/workspace/${workspaceId}/profile`
    );
    return result;
  },

  workspaceProfileGet: (businessId: string, workspaceId: string) => {
    return `https://stgstretegic.blob.core.windows.net/business-public/business/${businessId}/workspace/${workspaceId}/profile?`;
  },

  workspaceProfileDelete: async (businessId: string, workspaceId: string) => {
    return await StorageService.deleteFile(
      "business-public",
      `https://stgstretegic.blob.core.windows.net/business-public/business/${businessId}/workspace/${workspaceId}/profile`
    );
  },
};
