import requests from "./http.service";
import { AxiosResponse } from "axios";

const GdsServices = {
  getPacsData(query: string): Promise<AxiosResponse> {
    return requests.get(`/gds-reconciliation/pacs?${query ?? ""}`);
  },
  getVendorsData(query: string): Promise<AxiosResponse> {
    return requests.get(`/gds-reconciliation/patients?${query ?? ""}`);
  },
  getUnmatchedData(): Promise<AxiosResponse> {
    return requests.get(`/gds-reconciliation/unverifiedCounts`);
  },
  getMatchedData(): Promise<AxiosResponse> {
    return requests.get(`/gds-reconciliation/verifiedWithoutUnverified`);
  },
  getAllFacilities(): Promise<AxiosResponse> {
    return requests.get(`/gds-reconciliation/findFacilities`);
  },
  getAllExamGroups(): Promise<AxiosResponse> {
    return requests.get(`/gds-reconciliation/findExamGroups`);
  },
  getPatientsByDateFacilityAndExamGroup(
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ): Promise<AxiosResponse> {
    return requests.get(
      `/gds-reconciliation/findPatientsByDateFacilityAndExamGroup`,
      {
        params: {
          start: encodeURIComponent(start),
          end: encodeURIComponent(end),
          facilityName: encodeURIComponent(facilityName),
          examGroup: encodeURIComponent(examGroup),
        },
      }
    );
  },
  getExamTypeCountsByDateAndFacility(
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ): Promise<AxiosResponse> {
    return requests.get(
      `/gds-reconciliation/findExamTypeCountsByDateAndFacility`,
      {
        params: {
          start: encodeURIComponent(start),
          end: encodeURIComponent(end),
          facilityName: encodeURIComponent(facilityName),
          examGroup: encodeURIComponent(examGroup),
        },
      }
    );
  },
  getDistinctNewPatientsByDateFacilityAndExamGroup(
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ): Promise<AxiosResponse> {
    return requests.get(
      `/gds-reconciliation/findDistinctNewPatientsByDateFacilityAndExamGroup`,
      {
        params: {
          start: encodeURIComponent(start),
          end: encodeURIComponent(end),
          facilityName: encodeURIComponent(facilityName),
          examGroup: encodeURIComponent(examGroup),
        },
      }
    );
  },
  getMismatchedFacilityNewPatients(
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ): Promise<AxiosResponse> {
    return requests.get(
      `/gds-reconciliation/findMismatchedFacilityNewPatients`,
      {
        params: {
          start: encodeURIComponent(start),
          end: encodeURIComponent(end),
          facilityName: encodeURIComponent(facilityName),
          examGroup: encodeURIComponent(examGroup),
        },
      }
    );
  },
  getPatientVerificationStats(
    startDate: string,
    endDate: string,
    facilityName: string
  ): Promise<AxiosResponse> {
    return requests.get(`/gds-reconciliation/getPatientVerificationStats`, {
      params: {
        startDate: encodeURIComponent(startDate),
        endDate: encodeURIComponent(endDate),
        facilityName: encodeURIComponent(facilityName),
      },
    });
  },
  getSummaryReport(
    start: string,
    end: string,
    examGroup: string
  ): Promise<AxiosResponse> {
    return requests.get(`/gds-reconciliation/getSummaryReport`, {
      params: {
        start: encodeURIComponent(start),
        end: encodeURIComponent(end),
        examGroup: encodeURIComponent(examGroup),
      },
    });
  },
  getNewSummaryDetails(
    startDate: string,
    endDate: string,
    page: number,
    limit: number,
    verified?: boolean | null,
    examClass?: string | null,
    vendorId?: string | null
  ): Promise<AxiosResponse> {
    const params = {
      startDate,
      endDate,
      page,
      limit,
      verified:
        verified !== null && verified !== undefined ? verified : undefined,
      examClass: examClass ? encodeURIComponent(examClass) : undefined, // Handle examClass as optional
      vendorId: vendorId ? encodeURIComponent(vendorId) : undefined,
    };
    return requests.get(`/gds-reconciliation/getNewSummaryDetails`, { params });
  },
  getNewSummaryReport(
    start: string,
    end: string,
    examClass: string,
    vendorId?: string | null
  ): Promise<AxiosResponse> {
    const params = {
      start: encodeURIComponent(start),
      end: encodeURIComponent(end),
      examClass: examClass ? encodeURIComponent(examClass) : undefined,
      vendorId: vendorId ? encodeURIComponent(vendorId) : undefined,
    };
    return requests.get(`/gds-reconciliation/getNewSummaryReport`, { params });
  },

  // GdsServices.ts
  createPatientRecord(
    formData: FormData,
    fileType: string,
    fileName: string,
    fileUrl: string
  ) {
    // attach meta fields before POST
    formData.append("fileName", fileName);
    formData.append("fileUrl", fileUrl);

    return requests.post(
      `/gds-reconciliation/createDraftRecord?fileType=${fileType}`,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
  },

  getReconciliationDetails(
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ): Promise<AxiosResponse> {
    return requests.get(`/gds-reconciliation/getReconciliationDetails`, {
      params: {
        start: encodeURIComponent(start),
        end: encodeURIComponent(end),
        facilityName: encodeURIComponent(facilityName),
        examGroup: encodeURIComponent(examGroup),
      },
    });
  },
  updatePatientRecords(payload: any): Promise<AxiosResponse> {
    return requests.put(`/gds-reconciliation/updatePatientRecords`, payload);
  },
  getAllBusinessMail(): Promise<AxiosResponse> {
    return requests.get(`/user/getAllBusinessMail`);
  },
  sendMail(forData: boolean, emails: string[]): Promise<AxiosResponse> {
    return requests.post(`/gds-reconciliation/sendMail`, {
      forData,
      emails,
    });
  },
  getNewData(
    page: number,
    limit: number,
    matchPercent?: any,
    startDate?: string,
    endDate?: string,
    facilityName?: string,
    verifiedLess100?: boolean,
    verified?: boolean | null,
    vendorId?: string,
    isExport?: boolean
  ): Promise<any[]> {
    const params: any = {
      page,
      limit,
      matchPercent,
      startDate: startDate ? encodeURIComponent(startDate) : undefined,
      endDate: endDate ? encodeURIComponent(endDate) : undefined,
      facilityName: facilityName ? encodeURIComponent(facilityName) : undefined,
      verifiedLess100: verifiedLess100 ? verifiedLess100 : undefined,
      verified:
        verified !== null && verified !== undefined ? verified : undefined, // Explicitly handle "Not Verified"
      vendorId: vendorId ? vendorId : undefined,
      isExport: isExport !== undefined ? isExport : false, // Handle isExport as optional
    };

    return requests.get(`gds-reconciliation/getNewData`, { params });
  },

  downloadCSVData(
    page: number,
    limit: number,
    matchPercent?: any,
    startDate?: string,
    endDate?: string,
    facilityName?: string,
    verifiedLess100?: boolean,
    verified?: boolean | null
  ): Promise<any[]> {
    const params: any = {
      page,
      limit,
      matchPercent,
      startDate: startDate ? encodeURIComponent(startDate) : undefined,
      endDate: endDate ? encodeURIComponent(endDate) : undefined,
      facilityName: facilityName ? encodeURIComponent(facilityName) : undefined,
      verifiedLess100: verifiedLess100 ? verifiedLess100 : undefined,
      verified:
        verified !== null && verified !== undefined ? verified : undefined, // Explicitly handle "Not Verified"
    };
    return requests.get(`gds-reconciliation/downloadData`, { params });
  },

  getReconciliationData(
    startDate: string,
    endDate: string,
    facilityName: string,
    vendorId?: string
  ): Promise<any[]> {
    return requests.get(`gds-reconciliation/getReconciliationData`, {
      params: {
        startDate: encodeURIComponent(startDate),
        endDate: encodeURIComponent(endDate),
        facilityName: facilityName
          ? encodeURIComponent(facilityName)
          : undefined,
        vendorId: vendorId ? vendorId : undefined,
      },
    });
  },
  getNewDashboardData(startDate?: string, endDate?: string, vendorId?: string | null): Promise<any[]> {
    const params: any = {
      startDate: startDate ? encodeURIComponent(startDate) : undefined,
      endDate: endDate ? encodeURIComponent(endDate) : undefined,
      vendorId: vendorId ? encodeURIComponent(vendorId) : undefined,
    };
    return requests.get(`gds-reconciliation/getNewDashboardData`, { params });
  },
  getDescripencyChart(
    startDate?: string,
    endDate?: string,
    facilityName?: string,
    vendorId?: string | null
  ): Promise<any> {
    const params: any = {
      startDate: startDate ? encodeURIComponent(startDate) : undefined,
      endDate: endDate ? encodeURIComponent(endDate) : undefined,
      facilityName: facilityName ? encodeURIComponent(facilityName) : undefined,
      vendorId: vendorId ? encodeURIComponent(vendorId) : undefined,
    };
    return requests.get(`/gds-reconciliation/getDescripencyChart`, { params });
  },

  getFiles(page: number, limit: number, fileType?: string, month?: string, sort?: 'asc' | 'desc', uploadedBy?: string): Promise<any[]> {
    const params: any = {
      page,
      limit,
      fileType,
      month,
      sort,
      uploadedBy: uploadedBy ? encodeURIComponent(uploadedBy) : undefined, // Handle uploadedBy as optional
    };
    return requests.get(`gds-reconciliation/getFiles`, { params });
  },
  approveFile(id: string): Promise<any[]> {
    return requests.post(
      `gds-reconciliation/approveFile?id=${encodeURIComponent(id)}`
    );
  },
  rejectFile(id: string): Promise<any[]> {
    return requests.post(
      `gds-reconciliation/rejectFile?id=${encodeURIComponent(id)}`
    );
  },
  deleteFile(id: string): Promise<any[]> {
    return requests.delete(
      `gds-reconciliation/deleteFile?id=${encodeURIComponent(id)}`
    );
  },
};

export default GdsServices;
