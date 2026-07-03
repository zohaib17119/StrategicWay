import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GdsServices from "src/Services/gds.service";

interface InitialState {
  pacsData: any;
  vendorsData: any;
  unmatchedData: any;
  matchedData: any;
  allFacilities: any;
  allExamGroups: any;
  patientsbyFacilityExamGroup: any;
  examTypeCountsByDateAndFacility: any;
  distinctNewPatientsByDateFacilityAndExamGroup: any;
  mismatchedFacilityNewPatients: any;
  patientVerificationStats: any;
  pacsDataCount: number;
  vendorsDataCount: number;
  summaryReport: any;
  patientRecord: any;
  reconciliationDetails: any;
  allBusinessMail: any;
  PatientsDummyData: any;
  reconciliationData: any;
  newDashboardData: any;
  DiscrepancyChartData: any;
  pateintDataForExport: any;
  files: any;
  newSummeryReport: any;
  newSummeryReportDetails: any;
  summeryReportDetailsForExport: any;
  DashboardVendorId: string | null;
  sendBusinessMailStatus: "pending" | "error" | "success" | "idle";
  allBusinessStatus: "pending" | "error" | "success" | "idle";
  reconciliationStatus: "pending" | "error" | "success" | "idle";
  status: "pending" | "error" | "success" | "idle";
  SummeryStatus: "pending" | "error" | "success" | "idle";
  deleteFileStatus: "pending" | "error" | "success" | "idle";
  newDashboardDataStatus: "pending" | "error" | "success" | "idle";
  disrepancyChartDataStatus: "pending" | "error" | "success" | "idle";
  approveFileStatus: "pending" | "error" | "success" | "idle";
  unmatchedStatus: "pending" | "error" | "success" | "idle";
  matchedStatus: "pending" | "error" | "success" | "idle";
  patienDataForExportStatus: "pending" | "error" | "success" | "idle";
  summeryReportDetailsForExportStatus: "pending" | "error" | "success" | "idle";
  reconciliationDataStatus: "pending" | "error" | "success" | "idle";
  discrepancyChartDataStatus: "pending" | "error" | "success" | "idle";
  dashboardStartDate: string | null;
  dashboardEndDate: string | null;
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

// ** Fetch PACS Data
export const fetchPacsDataAction = createAsyncThunk(
  "gds/fetchPacsData",
  async (query: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await GdsServices.getPacsData(query);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchVendorsDataAction = createAsyncThunk(
  "gds/fetchVendorsData",
  async (query: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await GdsServices.getVendorsData(query);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchUnmatchedDataAction = createAsyncThunk(
  "gds/fetchUnmatchedData",
  async (_, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleUnmatchedStatus("pending"));
    try {
      const response = await GdsServices.getUnmatchedData();
      dispatch(slice.actions.handleUnmatchedStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleUnmatchedStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchMatchedDataAction = createAsyncThunk(
  "gds/fetchMatchedData",
  async (_, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleMatchedStatus("pending"));
    try {
      const response = await GdsServices.getMatchedData();
      dispatch(slice.actions.handleMatchedStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleMatchedStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchAllFacilitiesAction = createAsyncThunk(
  "gds/fetchAllFacilities",
  async (_, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await GdsServices.getAllFacilities();
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchAllExamGroupsAction = createAsyncThunk(
  "gds/fetchAllExamGroups",
  async (_, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await GdsServices.getAllExamGroups();
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchPatientsByDateFacilityAndExamGroupAction = createAsyncThunk(
  "gds/fetchPatientsByDateFacilityAndExamGroup",
  async (
    {
      start,
      end,
      facilityName,
      examGroup,
    }: { start: string; end: string; facilityName: string; examGroup: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleReconciliationStatus("pending"));
    try {
      const response = await GdsServices.getPatientsByDateFacilityAndExamGroup(
        start,
        end,
        facilityName,
        examGroup
      );
      dispatch(slice.actions.handleReconciliationStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleReconciliationStatus("error"));
      return error.response?.data;
    }
  }
);

export const fetchExamTypeCountsByDateAndFacilityAction = createAsyncThunk(
  "gds/fetchExamTypeCountsByDateAndFacility",
  async (
    {
      start,
      end,
      facilityName,
      examGroup,
    }: { start: string; end: string; facilityName: string; examGroup: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleReconciliationStatus("pending"));
    try {
      const response = await GdsServices.getExamTypeCountsByDateAndFacility(
        start,
        end,
        facilityName,
        examGroup
      );
      dispatch(slice.actions.handleReconciliationStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleReconciliationStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchDistinctNewPatientsByDateFacilityAndExamGroupAction = createAsyncThunk(
  "gds/fetchDistinctNewPatientsByDateFacilityAndExamGroup",
  async (
    {
      start,
      end,
      facilityName,
      examGroup,
    }: {
      start: string;
      end: string;
      facilityName: string;
      examGroup: string;
    },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleReconciliationStatus("pending"));
    try {
      const response = await GdsServices.getDistinctNewPatientsByDateFacilityAndExamGroup(
        start,
        end,
        facilityName,
        examGroup
      );
      dispatch(slice.actions.handleReconciliationStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleReconciliationStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchMismatchedFacilityNewPatientsAction = createAsyncThunk(
  "gds/fetchMismatchedFacilityNewPatients",
  async (
    {
      start,
      end,
      facilityName,
      examGroup,
    }: { start: string; end: string; facilityName: string; examGroup: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleReconciliationStatus("pending"));
    try {
      const response = await GdsServices.getMismatchedFacilityNewPatients(
        start,
        end,
        facilityName,
        examGroup
      );
      dispatch(slice.actions.handleReconciliationStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleReconciliationStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchPatientVerificationStatsAction = createAsyncThunk(
  "gds/fetchPatientVerificationStats",
  async (
    {
      startDate,
      endDate,
      facilityName,
    }: { startDate: string; endDate: string; facilityName: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await GdsServices.getPatientVerificationStats(
        startDate,
        endDate,
        facilityName
      );
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response?.data;
    }
  }
);

export const fetchSummaryReportAction = createAsyncThunk(
  "gds/fetchSummaryReport",
  async (
    {
      start,
      end,
      examGroup,
    }: { start: string; end: string; examGroup: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleSummeryStatus("pending"));
    try {
      const response = await GdsServices.getSummaryReport(
        start,
        end,
        examGroup
      );
      dispatch(slice.actions.handleSummeryStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleSummeryStatus("error"));
      return error.response?.data;
    }
  }
);

export const fetchSummaryReportDetailsAction = createAsyncThunk(
  "gds/fetchSummaryReportDetails",
  async (
    {
      start,
      end,
      page,
      limit,
      verified,
      examClass,
      vendorId,
    }: {
      page: number;
      limit: number;
      start: string;
      end: string;
      verified?: boolean;
      examClass?: string;
      vendorId?: string | null;
    },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleSummeryStatus("pending"));
    try {
      const response = await GdsServices.getNewSummaryDetails(
        start,
        end,
        page,
        limit,
        verified,
        examClass,
        vendorId
      );
      dispatch(slice.actions.handleSummeryStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleSummeryStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchSummaryReportDetailsActionForExport = createAsyncThunk(
  "gds/fetchSummaryReportDetailsForExport",
  async (
    {
      start,
      end,
      page,
      limit,
      verified,
      examClass,
      vendorId,
    }: {
      page: number;
      limit: number;
      start: string;
      end: string;
      verified?: boolean;
      examClass?: string;
      vendorId?: string | null;
    },
    { getState, dispatch }: Redux
  ) => {
    dispatch(
      slice.actions.handleSummeryReportDetailsForExportStatus("pending")
    );
    try {
      const response = await GdsServices.getNewSummaryDetails(
        start,
        end,
        page,
        limit,
        verified,
        examClass,
        vendorId
      );
      dispatch(
        slice.actions.handleSummeryReportDetailsForExportStatus("success")
      );
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(
        slice.actions.handleSummeryReportDetailsForExportStatus("error")
      );
      return error.response?.data;
    }
  }
);

export const fetchNewSummeryReportAction = createAsyncThunk(
  "gds/fetchNewSummeryReport",

  async (
    {
      start,
      end,
      examClass,
      vendorId,
    }: { start: string; end: string; examClass: string; vendorId?: string | null },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleSummeryStatus("pending"));
    try {
      const response = await GdsServices.getNewSummaryReport(
        start,
        end,
        examClass,
        vendorId
      );
      dispatch(slice.actions.handleSummeryStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleSummeryStatus("error"));
      return error.response?.data;
    }
  }
);

export const createPatientRecordAction = createAsyncThunk(
  "gds/createPatientRecord",
  async (
    {
      formData,
      fileType,
      fileName,
      fileUrl,
    }: {
      formData: FormData;
      fileType: string;
      fileName: string;
      fileUrl: string;
    },
    { dispatch }
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    toast.info("File uploaded successfully!. Processing necessary validations. \nPlease be patient this may take a while")

    try {
      const res = await GdsServices.createPatientRecord(
        formData,
        fileType,
        fileName,
        fileUrl
      );
      dispatch(slice.actions.handleStatus("success"));
      toast.success(res.data.message || "Patient record created successfully!");
      return res.data;
    } catch (err) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(err.response?.data?.message || "Something went wrong!");
      throw err;
    }
  }
);

export const fetchReconciliationDetailsAction = createAsyncThunk(
  "gds/fetchReconciliationDetails",
  async (
    {
      start,
      end,
      facilityName,
      examGroup,
    }: { start: string; end: string; facilityName: string; examGroup: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await GdsServices.getReconciliationDetails(
        start,
        end,
        facilityName,
        examGroup
      );
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response?.data;
    }
  }
);
export const updatePatientRecordsAction = createAsyncThunk(
  "gds/updatePatientRecords",
  async (payload: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await GdsServices.updatePatientRecords(payload);
      dispatch(slice.actions.handleStatus("success"));
      toast.success("Patient record updated successfully!");
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response?.data;
    }
  }
);

export const fetchAllBusinessMailAction = createAsyncThunk(
  "gds/fetchAllBusinessMail",
  async (_, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleAllBusinessStatus("pending"));
    try {
      const response = await GdsServices.getAllBusinessMail();
      dispatch(slice.actions.handleAllBusinessStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleAllBusinessStatus("error"));
      return error.response?.data;
    }
  }
);

export const sendMailAction = createAsyncThunk(
  "gds/sendMail",
  async (
    { forData, emails }: { forData: boolean; emails: string[] },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleSendBusinessMailStatus("pending"));
    try {
      const response = await GdsServices.sendMail(forData, emails);
      dispatch(slice.actions.handleSendBusinessMailStatus("success"));
      toast.success("Mail sent successfully!");
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleSendBusinessMailStatus("error"));
      return error.response?.data;
    }
  }
);

export const getDummyMatchedPatientsAction = createAsyncThunk(
  "gds/getDummyMatchedPatients",
  async (
    {
      page,
      limit,
      matchPercent,
      startDate,
      endDate,
      facilityName,
      verifiedLess100,
      verified,
      vendorId,
    }: {
      page: number;
      limit: number;
      matchPercent?: any;
      startDate?: string;
      endDate?: string;
      facilityName?: string;
      verifiedLess100?: boolean;
      verified?: boolean;
      vendorId?: string;
    },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    dispatch(slice.actions.handleReconciliationDataStatus("pending"));
    try {
      const response = await GdsServices.getNewData(
        page,
        limit,
        matchPercent,
        startDate,
        endDate,
        facilityName,
        verifiedLess100,
        verified,
        vendorId
      );
      dispatch(slice.actions.handleStatus("success"));
      dispatch(slice.actions.handleReconciliationDataStatus("success"));
      return response;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      dispatch(slice.actions.handleReconciliationDataStatus("error"));
      return error.response?.data;
    }
  }
);
export const getPatientDataForExportAction = createAsyncThunk(
  "gds/getPatientDataForExport",
  async (
    {
      page,
      limit,
      matchPercent,
      startDate,
      endDate,
      facilityName,
      verifiedLess100,
      verified,
      vendorId,
      isExport,
    }: {
      page: number;
      limit: number;
      matchPercent?: any;
      startDate?: string;
      endDate?: string;
      facilityName?: string;
      verifiedLess100?: boolean;
      verified?: boolean;
      vendorId?: string;
      isExport?: boolean;
    },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handlePatienDataForExportStatus("pending"));
    try {
      const response = await GdsServices.getNewData(
        page,
        limit,
        matchPercent,
        startDate,
        endDate,
        facilityName,
        verifiedLess100,
        verified,
        vendorId,
        isExport
      );
      dispatch(slice.actions.handlePatienDataForExportStatus("success"));
      return response;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handlePatienDataForExportStatus("error"));
      return error.response?.data;
    }
  }
);
export const fetchReconciliationDataAction = createAsyncThunk(
  "gds/fetchReconciliationData",
  async (
    {
      startDate,
      endDate,
      facilityName,
      vendorId,
    }: { startDate: string; endDate: string; facilityName: string; vendorId?: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleReconciliationDataStatus("pending"));
    try {
      const response = await GdsServices.getReconciliationData(
        startDate,
        endDate,
        facilityName,
        vendorId
      );
      dispatch(slice.actions.handleReconciliationDataStatus("success"));
      return response;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleReconciliationDataStatus("error"));
      return error.response?.data;
    }
  }
);

export const fetchFilesAction = createAsyncThunk(
  "gds/fetchFiles",
  async ({ page, limit, fileType, month, sort, uploadedBy }: { page: number; limit: number; fileType?: string; month?: string; sort?: 'asc' | 'desc'; uploadedBy?: string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await GdsServices.getFiles(page, limit, fileType, month, sort, uploadedBy);
      dispatch(slice.actions.handleStatus("success"));
      return response;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response?.data;
    }
  }
);
export const approveFileAction = createAsyncThunk(
  "gds/approveFile",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleApproveFileStatus("pending"));
    try {
      const response = await GdsServices.approveFile(id);
      dispatch(slice.actions.handleApproveFileStatus("success"));
      return response;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleApproveFileStatus("error"));
      return error.response?.data;
    }
  }
);
export const rejectFileAction = createAsyncThunk(
  "gds/rejectFile",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleApproveFileStatus("pending"));
    try {
      const response = await GdsServices.rejectFile(id);
      dispatch(slice.actions.handleApproveFileStatus("success"));
      return response;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleApproveFileStatus("error"));
      return error.response?.data;
    }
  }
);
export const deleteFileAction = createAsyncThunk(
  "gds/deleteFile",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleDeleteFileStatus("pending"));
    toast.info("Deleting file...");
    try {
      const response = await GdsServices.deleteFile(id);
      dispatch(slice.actions.handleDeleteFileStatus("success"));
      toast.success("File deleted successfully!");
      return response;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleDeleteFileStatus("error"));

      return error.response?.data;
    }
  }
);

export const getNewDashboardDataAction = createAsyncThunk(
  "gds/getNewDashboardData",
  async (
    { startDate, endDate, vendorId }: { startDate?: string; endDate?: string; vendorId?: string | null },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleNewDashboardDataStatus("pending"));
    try {
      const response = await GdsServices.getNewDashboardData(
        startDate,
        endDate,
        vendorId
      );
      dispatch(slice.actions.handleNewDashboardDataStatus("success"));
      return response;
    } catch (error) {
      dispatch(slice.actions.handleNewDashboardDataStatus("error"));
      return error.response?.data;
    }
  }
);

export const getDescripencyChartAction = createAsyncThunk(
  "gds/getDescripencyChart",
  async (
    {
      startDate,
      endDate,
      facilityName,
      vendorId
    }: { startDate?: string; endDate?: string; facilityName?: string; vendorId?: string | null },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleDisrepancyChartDataStatus("pending"));
    try {
      const response = await GdsServices.getDescripencyChart(
        startDate,
        endDate,
        facilityName,
        vendorId
      );
      dispatch(slice.actions.handleDisrepancyChartDataStatus("success"));
      return response;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      dispatch(slice.actions.handleDisrepancyChartDataStatus("error"));
      return error.response?.data;
    }
  }
);

export const slice = createSlice({
  name: "gds",
  initialState: {
    pacsData: [],
    vendorsData: [],
    unmatchedData: [],
    matchedData: [],
    allFacilities: [],
    allExamGroups: [],
    examTypeCountsByDateAndFacility: [],
    distinctNewPatientsByDateFacilityAndExamGroup: [],
    mismatchedFacilityNewPatients: [],
    patientsbyFacilityExamGroup: [],
    patientVerificationStats: [],
    pacsDataCount: 0,
    vendorsDataCount: 0,
    summaryReport: [],
    patientRecord: [],
    reconciliationDetails: [],
    allBusinessMail: [],
    PatientsDummyData: [],
    reconciliationData: [],
    files: [],
    allBusinessMailCount: 0,
    newDashboardData: [],
    DiscrepancyChartData: [],
    pateintDataForExport: [],
    newSummeryReport: [],
    newSummeryReportDetails: [],
    summeryReportDetailsForExport: [],
    DashboardVendorId: null,
    summeryReportDetailsForExportStatus: "idle",
    patienDataForExportStatus: "idle",
    SummeryStatus: "idle",
    status: "idle",
    allBusinessStatus: "idle",
    sendBusinessMailStatus: "idle",
    reconciliationStatus: "idle",
    deleteFileStatus: "idle",
    newDashboardDataStatus: "idle",
    disrepancyChartDataStatus: "idle",
    approveFileStatus: "idle",
    unmatchedStatus: "idle",
    matchedStatus: "idle",
    reconciliationDataStatus: "idle",
    discrepancyChartDataStatus: "idle",
    dashboardStartDate: (() => {
      const today = new Date();
      const currentYear = today.getUTCFullYear();
      const currentMonth = today.getUTCMonth();
      // Get two months ago
      let twoMonthsAgo = currentMonth - 2;
      let yearForTwoMonthsAgo = currentYear;
      
      if (twoMonthsAgo < 0) {
        twoMonthsAgo = 12 + twoMonthsAgo; // Handle negative months
        yearForTwoMonthsAgo = currentYear - 1;
      }
      
      const startDate = new Date(Date.UTC(yearForTwoMonthsAgo, twoMonthsAgo, 1));
      const year = startDate.getUTCFullYear();
      const month = String(startDate.getUTCMonth() + 1).padStart(2, '0');
      const day = String(startDate.getUTCDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    })(),
    dashboardEndDate: (() => {
      const today = new Date();
      const currentYear = today.getUTCFullYear();
      const currentMonth = today.getUTCMonth();
      const endDate = new Date(Date.UTC(currentYear, currentMonth, today.getUTCDate()));
      const year = endDate.getUTCFullYear();
      const month = String(endDate.getUTCMonth() + 1).padStart(2, '0');
      const day = String(endDate.getUTCDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    })(),
  } as InitialState,
  reducers: {
    setDashboardStartDate: (state, action) => {
      state.dashboardStartDate = action.payload;
    },
    setDashboardEndDate: (state, action) => {
      state.dashboardEndDate = action.payload;
    },
    setDashboardVendorId: (state, action) => {
     state.DashboardVendorId = action.payload;
    },
    handleStatus: (state, action) => {
      return { ...state, status: action.payload };
    },
    handleAllBusinessStatus: (state, action) => {
      return { ...state, allBusinessStatus: action.payload };
    },
    handleSendBusinessMailStatus: (state, action) => {
      return { ...state, sendBusinessMailStatus: action.payload };
    },
    handleSummeryStatus: (state, action) => {
      return { ...state, SummeryStatus: action.payload };
    },
    resetPacsData: (state) => {
      return { ...state, pacsData: [] };
    },
    clearSummeryReport(state) {
      return { ...state, summaryReport: [] };
    },
    handleReconciliationStatus: (state, action) => {
      return { ...state, reconciliationStatus: action.payload };
    },
    handleDeleteFileStatus: (state, action) => {
      return { ...state, deleteFileStatus: action.payload };
    },
    handleNewDashboardDataStatus: (state, action) => {
      return { ...state, newDashboardDataStatus: action.payload };
    },
    handleDisrepancyChartDataStatus: (state, action) => {
      return { ...state, disrepancyChartDataStatus: action.payload };
    },
    handleApproveFileStatus: (state, action) => {
      return { ...state, approveFileStatus: action.payload };
    },
    handleMatchedStatus: (state, action) => {
      return { ...state, matchedStatus: action.payload };
    },
    handleUnmatchedStatus: (state, action) => {
      return { ...state, unmatchedStatus: action.payload };
    },
    handlePatienDataForExportStatus: (state, action) => {
      return { ...state, patienDataForExportStatus: action.payload };
    },
    handleSummeryReportDetailsForExportStatus: (state, action) => {
      return { ...state, summeryReportDetailsForExportStatus: action.payload };
    },

    resetSummaryReportForExport: (state) => {
      state.summeryReportDetailsForExport = [];
      state.summeryReportDetailsForExportStatus = "idle";
    },
    clearReconciliationData: (state) => {
      state.reconciliationData = [];
      state.reconciliationDataStatus = "idle";
    },
    handleReconciliationDataStatus: (state, action) => {
      return { ...state, reconciliationDataStatus: action.payload };
      console.log("reconciliationDataStatus", state.reconciliationDataStatus);
    },
    // Update individual file without refreshing entire list
    updateIndividualFile: (state, action) => {
      const { fileId, updatedFile } = action.payload;
      
      // Check if files.data exists and is an array
      if (state.files?.data && Array.isArray(state.files.data)) {
        const fileIndex = state.files.data.findIndex((file: any) => file._id === fileId);

        if (fileIndex !== -1) {
          state.files.data[fileIndex] = {
            ...state.files.data[fileIndex],
            ...updatedFile
          };
        } else {
          // do nothing
        }
      } else {
        // do nothing
      }
    },
    // Remove individual file from state when deleted from Firebase
    removeIndividualFile: (state, action) => {
      const { fileId } = action.payload;
      
      // Check if files.data exists and is an array
      if (state.files?.data && Array.isArray(state.files.data)) {
        const fileIndex = state.files.data.findIndex((file: any) => file._id === fileId);

        if (fileIndex !== -1) {
          // Remove the file from the array
          state.files.data.splice(fileIndex, 1);
          // Update total count
          if (state.files.total) {
            state.files.total = Math.max(0, state.files.total - 1);
          }
          // do nothing
        } else {
          // do nothing
        }
      } else {
        // do nothing
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPacsDataAction.fulfilled, (state, action) => {
      state.pacsData = Array.isArray(action?.payload?.data?.data)
        ? action.payload.data?.data
        : [];
      state.pacsDataCount = action?.payload?.data?.total || 0;
    });
    builder.addCase(fetchVendorsDataAction.fulfilled, (state, action) => {
      state.vendorsData = Array.isArray(action?.payload?.data?.data)
        ? action.payload.data?.data
        : [];
      state.vendorsDataCount = action?.payload?.data?.total || 0;
    });
    builder.addCase(fetchUnmatchedDataAction.fulfilled, (state, action) => {
      state.unmatchedData = action?.payload?.data;
    });
    builder.addCase(fetchMatchedDataAction.fulfilled, (state, action) => {
      state.matchedData = action?.payload?.data;
    });
    builder.addCase(fetchAllFacilitiesAction.fulfilled, (state, action) => {
      state.allFacilities = Array.isArray(action?.payload?.data)
        ? action.payload.data.sort((a, b) => a.label.localeCompare(b.label))
        : [];
    });
    builder.addCase(fetchAllExamGroupsAction.fulfilled, (state, action) => {
      state.allExamGroups = action?.payload?.data;
    });
    builder.addCase(
      fetchPatientsByDateFacilityAndExamGroupAction.fulfilled,
      (state, action) => {
        state.patientsbyFacilityExamGroup = action?.payload;
      }
    );
    builder.addCase(
      fetchExamTypeCountsByDateAndFacilityAction.fulfilled,
      (state, action) => {
        state.examTypeCountsByDateAndFacility = action?.payload;
      }
    );
    builder.addCase(
      fetchDistinctNewPatientsByDateFacilityAndExamGroupAction.fulfilled,
      (state, action) => {
        state.distinctNewPatientsByDateFacilityAndExamGroup = action?.payload;
      }
    );
    builder.addCase(
      fetchMismatchedFacilityNewPatientsAction.fulfilled,
      (state, action) => {
        state.mismatchedFacilityNewPatients = action?.payload;
      }
    );
    builder.addCase(
      fetchPatientVerificationStatsAction.fulfilled,
      (state, action) => {
        state.patientVerificationStats = action?.payload;
      }
    );
    builder.addCase(fetchSummaryReportAction.fulfilled, (state, action) => {
      state.summaryReport = action?.payload;
    });
    builder.addCase(createPatientRecordAction.fulfilled, (state, action) => {
      state.patientRecord = action?.payload;
    });
    builder.addCase(
      fetchReconciliationDetailsAction.fulfilled,
      (state, action) => {
        state.reconciliationDetails = action?.payload?.data;
      }
    );
    builder.addCase(fetchAllBusinessMailAction.fulfilled, (state, action) => {
      state.allBusinessMail = [];
      state.allBusinessMail = action?.payload?.data;
    });
    builder.addCase(
      getDummyMatchedPatientsAction.fulfilled,
      (state, action) => {
        state.PatientsDummyData = action?.payload?.data;
      }
    );
    builder.addCase(
      getPatientDataForExportAction.fulfilled,
      (state, action) => {
        state.pateintDataForExport = action?.payload?.data;
      }
    );

    builder.addCase(
      fetchReconciliationDataAction.fulfilled,
      (state, action) => {
        state.reconciliationData = action?.payload?.data?.data;
      }
    );
    builder.addCase(fetchFilesAction.fulfilled, (state, action) => {
      state.files = action?.payload?.data?.data;
    });
    builder.addCase(getNewDashboardDataAction.fulfilled, (state, action) => {
      state.newDashboardData = action?.payload?.data;
    });
    builder.addCase(getDescripencyChartAction.fulfilled, (state, action) => {
      state.DiscrepancyChartData = action?.payload?.data;
    });

    builder.addCase(fetchNewSummeryReportAction.fulfilled, (state, action) => {
      state.newSummeryReport = action?.payload?.data;
    });
    builder.addCase(
      fetchSummaryReportDetailsAction.fulfilled,
      (state, action) => {
        state.newSummeryReportDetails = action?.payload?.data;
      }
    );
    builder.addCase(
      fetchSummaryReportDetailsActionForExport.fulfilled,
      (state, action) => {
        state.summeryReportDetailsForExport = action?.payload?.data;
      }
    );
  },
});

export const {
  resetPacsData,
  clearSummeryReport,
  resetSummaryReportForExport,
  clearReconciliationData,
} = slice.actions;

export default slice.reducer;
