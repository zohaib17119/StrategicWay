import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";

// ** Actions Imports
import {
  fetchPacsDataAction,
  fetchVendorsDataAction,
  resetPacsData,
  fetchUnmatchedDataAction,
  fetchMatchedDataAction,
  fetchAllFacilitiesAction,
  fetchAllExamGroupsAction,
  fetchPatientsByDateFacilityAndExamGroupAction,
  fetchExamTypeCountsByDateAndFacilityAction,
  fetchDistinctNewPatientsByDateFacilityAndExamGroupAction,
  fetchMismatchedFacilityNewPatientsAction,
  fetchPatientVerificationStatsAction,
  fetchSummaryReportAction,
  clearSummeryReport,
  clearReconciliationData,
  createPatientRecordAction,
  fetchReconciliationDetailsAction,
  updatePatientRecordsAction,
  fetchAllBusinessMailAction,
  sendMailAction,
  getDummyMatchedPatientsAction,
  fetchReconciliationDataAction,
  fetchFilesAction,
  approveFileAction,
  rejectFileAction,
  deleteFileAction,
  getNewDashboardDataAction,
  getDescripencyChartAction,
  getPatientDataForExportAction,
  fetchSummaryReportDetailsAction,
  fetchNewSummeryReportAction,
  fetchSummaryReportDetailsActionForExport,
  slice
} from "../../store/apps/Gds";


export const useGds = () => {
  // ** Hook
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: RootState) => state.gds);

  const fetchPacsData = async ({
    startDate,
    endDate,
    page,
    limit,
    facilityName,
    verified,
  }: any) => {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);

    const endOfMonth = new Date();
    endOfMonth.setMonth(endOfMonth.getMonth() + 1);
    endOfMonth.setDate(0);

    const queryString = `page=${page}&limit=${limit}&startDate=${startDate}&endDate=${endDate}&facilityName=${encodeURIComponent(
      JSON.stringify(facilityName)
    )}${verified === true || verified === false ? `&verified=${verified}` : ""
      }`;

    return dispatch(fetchPacsDataAction(queryString));
  };
  const fetchVendorsData = async ({
    startDate,
    endDate,
    page,
    limit,
    facilityName,
    verified,
    vendorId, // Added vendorId to the parameters
  }: any) => {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);

    const endOfMonth = new Date();
    endOfMonth.setMonth(endOfMonth.getMonth() + 1);
    endOfMonth.setDate(0);
  
    const queryString = `page=${page}&limit=${limit}&startDate=${startDate}&endDate=${endDate}&facilityName=${encodeURIComponent(
      JSON.stringify(facilityName)
    )}${verified === true || verified === false ? `&verified=${verified}` : ""
      }${vendorId ? `&vendorId=${vendorId}` : ""}`;

    return dispatch(fetchVendorsDataAction(queryString));
  };
  const fetchUnmatchedData = async () => {
    return dispatch(fetchUnmatchedDataAction());
  };
  const fetchMatchedData = async () => {
    return dispatch(fetchMatchedDataAction());
  };
  const fetchAllFacilities = async () => {
    return dispatch(fetchAllFacilitiesAction());
  };
  const fetchAllExamGroups = async () => {
    return dispatch(fetchAllExamGroupsAction());
  };
  const fetchReconciliationData = async (
    startDate: string,
    endDate: string,
    facilityName: string,
    vendorId?: string
  ) => {
    return dispatch(
      fetchReconciliationDataAction({ startDate, endDate, facilityName, vendorId })
    );
  };
  const fetchPatientsByDateFacilityAndExamGroup = async (
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ) => {
    return dispatch(
      fetchPatientsByDateFacilityAndExamGroupAction({
        start,
        end,
        facilityName,
        examGroup,
      })
    );
  };
  const getExamTypeCountsByDateAndFacility = async (
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ) => {
    return dispatch(
      fetchExamTypeCountsByDateAndFacilityAction({
        start,
        end,
        facilityName,
        examGroup,
      })
    );
  };
  const getDistinctNewPatientsByDateFacilityAndExamGroup = async (
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ) => {
    return dispatch(
      fetchDistinctNewPatientsByDateFacilityAndExamGroupAction({
        start,
        end,
        facilityName,
        examGroup,
      })
    );
  };
  const getMismatchedFacilityNewPatients = async (
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ) => {
    return dispatch(
      fetchMismatchedFacilityNewPatientsAction({
        start,
        end,
        facilityName,
        examGroup,
      })
    );
  };
  const getPatientVerificationStats = async (
    startDate: string,
    endDate: string,
    facilityName: string
  ) => {
    return dispatch(
      fetchPatientVerificationStatsAction({ startDate, endDate, facilityName })
    );
  };
  const getSummaryReport = async (
    start: string,
    end: string,
    examGroup: string
  ) => {
    dispatch(clearSummeryReport());
    return dispatch(fetchSummaryReportAction({ start, end, examGroup }));
  };
  const fetchReconciliationDetails = async (
    start: string,
    end: string,
    facilityName: string,
    examGroup: string
  ) => {
    return dispatch(
      fetchReconciliationDetailsAction({ start, end, facilityName, examGroup })
    );
  };
  const updatePatientRecords = async (payload) => {
    return dispatch(updatePatientRecordsAction(payload)); // Call the Redux action
  };

  const getNewSummaryReport = async (
    start: string,
    end: string,
    examClass: string,
    vendorId?: string | null
  ) => {
    // Only adjust end date if end >= start
    let adjustedEnd = end;
    if (new Date(end) > new Date(start)) {
      const endDateObj = new Date(`${end}T00:00:00Z`);
      endDateObj.setUTCDate(endDateObj.getUTCDate() - 1);
      adjustedEnd = endDateObj.toISOString().slice(0, 10);
    }
    return dispatch(
      fetchNewSummeryReportAction({ start, end: adjustedEnd, examClass, vendorId })
    );
  };
  const getNewSummaryReportDetails = async (
    start: string,
    end: string,
    page: number,
    limit: number,
    verified: boolean,
    examClass: string,
    vendorId?: string | null
  ) => {
    // Only adjust end date if end >= start
    let adjustedEnd = end;
    if (new Date(end) > new Date(start)) {
      const endDateObj = new Date(`${end}T00:00:00Z`);
      endDateObj.setUTCDate(endDateObj.getUTCDate() - 1);
      adjustedEnd = endDateObj.toISOString().slice(0, 10);
    }
    return dispatch(
      fetchSummaryReportDetailsAction({
        start,
        end: adjustedEnd,
        page,
        limit,
        verified,
        examClass,
        vendorId,
      })
    );
  };
  const fetchSummaryReportDetailsForExport = async (
    start: string,
    end: string,
    page: number,
    limit: number,
    verified: boolean,
    examClass: string,
    vendorId?: string | null
  ) => {
    return dispatch(
      fetchSummaryReportDetailsActionForExport({
        start,
        end,
        page,
        limit,
        verified,
        examClass,
        vendorId,
      })
    );
  };
  // useGds.ts
  const createPatientRecord = async (
    file: File,
    fileType: string,
    fileName: string,
    fileUrl: string
  ) => {
    try {
      const formData = new FormData();
      formData.append("excels", file);
      // 🚀 meta fields can stay separate; service will append then
      const resp = await dispatch(
        createPatientRecordAction({ formData, fileType, fileName, fileUrl })
      ).unwrap();
      return resp;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const fetchAllBusinessMails = async () => {
    return dispatch(fetchAllBusinessMailAction());
  };

  const SendBusinessMails = async (forData, emails) => {
    return dispatch(sendMailAction({ forData, emails }));
  };
  //@ts-ignore
  const getDummyPatients = async (
    page: number,
    limit: number,
    matchPercent,
    startDate: string,
    endDate: string,
    facilityName: string,
    verifiedLess100: boolean,
    verified: boolean,
    vendorId?: string
  ) => {
    return dispatch(
      getDummyMatchedPatientsAction({
        page,
        limit,
        matchPercent,
        startDate,
        endDate,
        facilityName,
        verifiedLess100,
        verified,
        vendorId,
      })
    );
  };
  const getPatientDataForExport = async (
    page: number,
    limit: number,
    matchPercent,
    startDate: string,
    endDate: string,
    facilityName: string,
    verifiedLess100: boolean,
    verified: boolean,
    vendorId?: string,
    isExport: boolean = false
  ) => {
    return dispatch(
      getPatientDataForExportAction({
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
      })
    );
  };
  // Reset PACS data
  const clearPacsData = () => {
    dispatch(resetPacsData());
  };
  const getFiles = async ({page, limit,fileType, month, sort, uploadedBy }) => {
    return dispatch(fetchFilesAction({page, limit, fileType, month, sort, uploadedBy }));
  };

  const approveFile = async (fileId: string) => {
    return dispatch(approveFileAction(fileId));
  };

  const rejectFile = async (fileId: string) => {
    return dispatch(rejectFileAction(fileId));
  };

  const deleteFile = async (fileId: string) => {
    return dispatch(deleteFileAction(fileId));
  };

  const updateIndividualFile = (fileId: string, updatedFile: any) => {
    return dispatch({ type: 'gds/updateIndividualFile', payload: { fileId, updatedFile } });
  };

  const removeIndividualFile = (fileId: string) => {
    return dispatch({ type: 'gds/removeIndividualFile', payload: { fileId } });
  };

  const getNewDashboardData = async (startDate?: string, endDate?: string, vendorId?: string | null) => {
    return dispatch(getNewDashboardDataAction({ startDate, endDate, vendorId }));
  };

  const getDescripencyChart = async (
    startDate: string,
    endDate: string,
    facilityName: string,
    vendorId?: string | null
  ) => {
    return dispatch(
      getDescripencyChartAction({
        startDate,
        endDate,
        facilityName,
        vendorId,
      })
    );
  };

  const clearReconciliationDataCache = () => {
    dispatch(clearReconciliationData());
  };
  const setStartDateRedux = (date: string) => dispatch(slice.actions.setDashboardStartDate(date));
  const setEndDateRedux = (date: string) => dispatch(slice.actions.setDashboardEndDate(date));
  const setVendorIdRedux = (id: string | null) => dispatch(slice.actions.setDashboardVendorId(id));

  return {
    store,
    fetchPacsData,
    clearPacsData,
    fetchVendorsData,
    fetchUnmatchedData,
    fetchMatchedData,
    fetchAllFacilities,
    fetchAllExamGroups,
    fetchPatientsByDateFacilityAndExamGroup,
    getExamTypeCountsByDateAndFacility,
    getDistinctNewPatientsByDateFacilityAndExamGroup,
    getMismatchedFacilityNewPatients,
    getPatientVerificationStats,
    getSummaryReport,
    createPatientRecord,
    fetchReconciliationDetails,
    updatePatientRecords,
    fetchAllBusinessMails,
    SendBusinessMails,
    getDummyPatients,
    fetchReconciliationData,
    clearReconciliationDataCache,
    getFiles,
    approveFile,
    rejectFile,
    deleteFile,
    updateIndividualFile,
    removeIndividualFile,
    getNewDashboardData,
    getDescripencyChart,
    getPatientDataForExport,
    getNewSummaryReport,
    getNewSummaryReportDetails,
    fetchSummaryReportDetailsForExport,
    setStartDateRedux,
    setEndDateRedux,
    setVendorIdRedux,
  };
};
