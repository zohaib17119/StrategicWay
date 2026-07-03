import Papa from "papaparse";
import React, { useEffect, useState, useRef } from "react";
import Heading from "src/components/common/Heading";
import DataMatchingForm, { DataMatchingFormHandle } from "./DataMatchingForm";
import { Col, Row } from "react-bootstrap";
import DataMatchingTable from "./DataMatchingTable";
import { useGds } from "src/hooks/form/useGds";
import RecTable from "./RecTable";
import { toast } from "react-toastify";
import DataAccordian from "./DataAccordian";
import Button from "src/components/common/Button";
import ReconciliationSkeleton from "src/components/SkeltonLoaders/ReconciliationSkeleton";

const DataMatching: React.FC = () => {
  const {
    store: {
      unmatchedData,
      matchedData,
      allFacilities,
      allExamGroups,
      patientsbyFacilityExamGroup,
      examTypeCountsByDateAndFacility,
      reconciliationData,
      PatientsDummyData,
      patienDataForExportStatus,
      reconciliationDataStatus,
    },
    fetchMatchedData,
    fetchUnmatchedData,
    fetchAllFacilities,
    fetchAllExamGroups,
    fetchReconciliationData,
    clearReconciliationDataCache,
    getPatientDataForExport,
  } = useGds();

  // ────────────────────────── state ────────────────────────────
  const [patients, setPatients] = useState<any[]>([]);
  const [examCount, setExamCount] = useState(0);
  const [facility, setFacility] = useState("All Facilities");
  const [examGroup, setExamGroup] = useState("Select the Exam Code");
  const [period, setPeriod] = useState("Select period");
  const [percentDataMatched, setPercentDataMatched] = useState(0);
  const [passDownFacility, setPassDownFacility] = useState("");
  const [passDownExamGroup, setPassDownExamGroup] = useState("");
  const [passDownVendor, setPassDownVendor] = useState("");
  const [selectedVendorId, setSelectedVendorId] = useState<string | null>(null);
  const [matchPercent, setMatchPercent] = useState<number | null>(null); // default value - changed to null
  const [limit, setLimit] = useState(5); // State for items per page
  const [currentPage, setCurrentPage] = useState(1); // State for current page
  const [verifiedLess100, setVerifiedLess100] = useState(false);
  const [dataVerified, setDataVerified] = useState<boolean | null>(null); // changed to null
  const [formDataArray, setFormDataArray] = useState<
    { startDate: string; endDate: string; facilityName: string | null; vendorId?: string | null }[]
  >([]);
  const [isExporting, setIsExporting] = useState(false); // State to track export progress
  const [selectedRow, setSelectedRow] = useState<string | null>(null); // State to track the selected row
  const [showDataAccordion, setShowDataAccordion] = useState(false); // New state to control DataAccordion visibility

  const [submittedFormData, setSubmittedFormData] = useState<{
    startDate: string;
    endDate: string;
    facilityName: string | null;
    vendorId?: string | null;
  } | null>(null);

  const [matchingTableHeaders, setMatchingTableHeaders] = useState<string[]>([
    "PATIENT NAME",
    "PATIENT ID",
    "FACILITY (Vendor)",
    "EXAM",
    "STUDY DATE",
    "VERIFICATION STATUS",
  ]);

  // keep a ref to the form so we can re-submit it imperatively
  const formRef = useRef<DataMatchingFormHandle>(null);

  // ───────────────────────── lifecycle ─────────────────────────
  useEffect(() => {
    fetchUnmatchedData();
    fetchMatchedData();
    fetchAllFacilities();
    fetchAllExamGroups();
  }, []);

  // Cleanup effect - clear reconciliationData Redux state when route changes
  useEffect(() => {
    return () => {
      // This cleanup function runs when the component unmounts (route changes)
      clearReconciliationDataCache();
    };
  }, []);
  useEffect(() => {
    setPatients(patientsbyFacilityExamGroup?.data || []);
  }, [patientsbyFacilityExamGroup]);

  useEffect(() => {
    setExamCount(examTypeCountsByDateAndFacility?.data?.length || 0);
  }, [patientsbyFacilityExamGroup]);

  useEffect(() => {
    const totalPatients = patients.length;
    const matchedPatients = patients?.filter(
      (p) => p.verification_status === "Verified"
    ).length;
    setPercentDataMatched(
      totalPatients > 0 ? (matchedPatients / totalPatients) * 100 : 0
    );
  }, [patients]);

  const runExport = async () => {
    try {
      setIsExporting(true);
      const loadingToast = toast.loading("Preparing export...");

      const startDate = formDataArray[formDataArray.length - 1].startDate;
      const endDate = formDataArray[formDataArray.length - 1].endDate;
      const facilityName = formDataArray[formDataArray.length - 1].facilityName;
      const vendorId = formDataArray[formDataArray.length - 1].vendorId;

      // Get the actual count for the selected row type
      let actualLimit = 0;
      if (selectedRow === "Any") {
        actualLimit = reconciliationData[0]?.verified_less_100 ?? 0;
      } else if (selectedRow === "100%") {
        actualLimit = reconciliationData[0]?.per_100 ?? 0;
      } else if (selectedRow === "50%") {
        actualLimit = reconciliationData[0]?.per_50 ?? 0;
      } else if (selectedRow === "0%") {
        actualLimit = reconciliationData[0]?.per_0 ?? 0;
      } else if (selectedRow === "Verified") {
        actualLimit = reconciliationData[0]?.verified ?? 0;
      } else if (selectedRow === "Not Verified") {
        actualLimit = reconciliationData[0]?.not_verified ?? 0;
      } else {
        actualLimit = PatientsDummyData?.data?.total ?? 0;
      }

      if (actualLimit === 0) {
        toast.update(loadingToast, {
          render: "No records found for the selected criteria.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
        return;
      }

      let response = await getPatientDataForExport(
        1, 
        50000, 
        matchPercent,
        startDate,
        endDate,
        facilityName,
        verifiedLess100,
        dataVerified,
        vendorId,
        true
      );

      let allExportData = Array.isArray(response?.payload?.data?.data?.data)
        ? [...response.payload.data.data.data]
        : [];

      const totalPages = response?.payload?.data?.pageCount || 1;

      // If there are multiple pages, fetch all remaining pages
      if (totalPages > 1) {
        
        toast.update(loadingToast, {
          render: `Fetching all ${totalPages} pages of data...`,
        });

        for (let page = 2; page <= totalPages; page++) {
          const pageResponse = await getPatientDataForExport(
            page,
            50000, // Keep large limit
            matchPercent,
            startDate,
            endDate,
            facilityName,
            verifiedLess100,
            dataVerified,
            vendorId
          );

          const pageData = Array.isArray(pageResponse?.payload?.data?.data?.data)
            ? pageResponse.payload.data.data.data
            : [];
          
          allExportData = [...allExportData, ...pageData];
        }
      }
      // Validate we got the expected number of records
      if (allExportData.length < actualLimit) {
        toast.update(loadingToast, {
          render: `Warning: Expected ${actualLimit} records but only received ${allExportData.length}. Proceeding with export...`,
          type: "warning",
          isLoading: false,
          autoClose: 5000,
        });
      }

    

      // Remove 'pacsData' column from each row if it exists
      allExportData = allExportData.map((row: any) => {
        const { pacsData, ...rest } = row;
        return rest;
      });

      if (allExportData.length === 0) {
        toast.update(loadingToast, {
          render: "No data available for export",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
        return;
      }

      // Check file size before processing
      const estimatedSize = allExportData.length * 1000; // Rough estimate: 1KB per row
      if (estimatedSize > 100 * 1024 * 1024) {
        // 100MB limit
        toast.update(loadingToast, {
          render:
            "Data is too large to export. Please reduce the data set size.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
        return;
      }

      // Update progress
      toast.update(loadingToast, {
        render: "Processing data...",
      });

      const formatDate = (date: string) => {
        const d = new Date(date);
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        const year = String(d.getFullYear());
        return `${year}-${month}-${day}`;
      };
      // Process and format the data
      const formattedData = allExportData.map((item: any) => {
        const formattedGds = Array.isArray(item.gds)
          ? item.gds
              .map((gdsItem: any) =>
                Object.entries(gdsItem)
                  .map(([key, value]) => `${key}: ${value}`)
                  .join(", ")
              )
              .join(" | ") // Separate multiple objects with a pipe symbol
          : "";

        return {
          ...item,
          study_date: item.study_date ? formatDate(item.study_date) : "", // Format study_date
          read_date: item.read_date ? formatDate(item.read_date) : "", // Format read_date
          patient_dob: item.patient_dob ? formatDate(item.patient_dob) : "", // Format patient_dob
          gds: formattedGds,
        };
      });

      // Convert data to CSV
      const csvContent = Papa.unparse(formattedData, {
        quotes: true, // Ensure all fields are quoted to handle special characters
        newline: "\r\n", // Use CRLF for compatibility with Excel
      });
      // Create a Blob and download the file
      const csvBlob = new Blob([csvContent], { type: "text/csv" });
      const csvUrl = URL.createObjectURL(csvBlob);
      const link = document.createElement("a");

      link.href = csvUrl;
      link.download = "patient_data.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(csvUrl);

      toast.update(loadingToast, {
        render: "Export completed successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
    } catch (error) {
      toast.error("An error occurred during export. Please try again.");
    } finally {
      setIsExporting(false); // Reset exporting state to false
    }
  };

  const onSelectView = (
    facility: string,
    examGroup: string,
    period: string
  ) => {
    setFacility(facility);
    setExamGroup(examGroup);
    setPeriod(period);
    setPassDownFacility("");
    setPassDownExamGroup("");
  };

  const handleNewRowClick = (row: any) => {
    setSelectedRow(row.match);
    let percent = 100;
    let dataVerifiedValue: boolean | null = null;
    let verifiedLess100Value = false;

    if (row.match) {
      if (row.match === "100%") {
        verifiedLess100Value = false;
        dataVerifiedValue = true;
        percent = 100;
      } else if (row.match === "75%") {
        dataVerifiedValue = null;
        verifiedLess100Value = false;
        percent = 75;
      } else if (row.match === "50%") {
        dataVerifiedValue = null;
        verifiedLess100Value = false;
        percent = 50;
      } else if (row.match === "25%") {
        dataVerifiedValue = null;
        verifiedLess100Value = false;
        percent = 25;
      } else if (row.match === "0%") {
        dataVerifiedValue = null;
        verifiedLess100Value = false;
        percent = 0;
      } else if (row.match === "Any") {
        dataVerifiedValue = null;
        verifiedLess100Value = true;
        percent = null;
      } else if (row.match === "Verified") {
        dataVerifiedValue = true;
        verifiedLess100Value = false;
        percent = null;
      } else if (row.match === "Not Verified") {
        dataVerifiedValue = false;
        verifiedLess100Value = false;
        percent = null;
      }
    } else {
      percent = 0;
    }

    setVerifiedLess100(verifiedLess100Value);
    setDataVerified(dataVerifiedValue);
    setMatchPercent(percent);
    
    // Show DataAccordion when a reconciliation row is clicked
    setShowDataAccordion(true);
  };

  // Reconciliation & rowsFound meta (untouched)

  const reconciliationDataArray = {
    title: "Reconciliation",
    columns: ["MATCH %", "PARAMETERS", "COUNT", "ACTION"],
    data: [
      {
        match: "Any",
        parameters: "Verified but less than 100%",
        count: `${reconciliationData[0]?.verified_less_100 ?? 0} view`,
        action:
          selectedRow === "Any" && reconciliationData[0]?.verified_less_100 ? (
            <Button
              label="Export"
              variant="primary"
              onClick={runExport}
              disabled={
                patienDataForExportStatus === "pending" ||
                reconciliationData[0]?.verified_less_100 === 0
              }
              isLoading={patienDataForExportStatus === "pending"}
            />
          ) : (
            "View Export Option"
          ),
      },
      {
        match: "100%",
        parameters: "Verified Facility, Exam Desc, Patient DOB, Customer Name",
        count: `${reconciliationData[0]?.per_100 ?? 0} view`,
        action:
          selectedRow === "100%" && reconciliationData[0]?.per_100 ? (
            <Button
              label="Export"
              variant="primary"
              onClick={runExport}
              disabled={
                patienDataForExportStatus === "pending" ||
                reconciliationData[0]?.per_100 === 0
              }
              isLoading={patienDataForExportStatus === "pending"}
            />
          ) : (
            "View Export Option"
          ),
      },
      {
        match: "50%",
        parameters: "50% Matched Data on PACS",
        count: `${reconciliationData[0]?.per_50 ?? 0} view`,
        action:
          selectedRow === "50%" && reconciliationData[0]?.per_50 ? (
            <Button
              label="Export"
              variant="primary"
              onClick={runExport}
              disabled={
                patienDataForExportStatus === "pending" ||
                reconciliationData[0]?.per_50 === 0
              }
              isLoading={patienDataForExportStatus === "pending"}
            />
          ) : (
            "View Export Option"
          ),
      },
      {
        match: "0%",
        parameters: "0% Matched Data",
        count: `${reconciliationData[0]?.per_0 ?? 0} view`,
        action:
          selectedRow === "0%" && reconciliationData[0]?.per_0 ? (
            <Button
              label="Export"
              variant="primary"
              onClick={runExport}
              disabled={
                patienDataForExportStatus === "pending" ||
                reconciliationData[0]?.per_0 === 0
              }
              isLoading={patienDataForExportStatus === "pending"}
            />
          ) : (
            "View Export Option"
          ),
      },
      {
        match: "Verified",
        parameters: "Total verified Data",
        count: `${reconciliationData[0]?.verified ?? 0} view`,
        action:
          selectedRow === "Verified" && reconciliationData[0]?.verified ? (
            <Button
              label="Export"
              variant="primary"
              onClick={runExport}
              disabled={
                patienDataForExportStatus === "pending" ||
                reconciliationData[0]?.verified === 0
              }
              isLoading={patienDataForExportStatus === "pending"}
            />
          ) : (
            "View Export Option"
          ),
      },
      {
        match: "Not Verified",
        parameters: "Total Not verified Data",
        count: `${reconciliationData[0]?.not_verified ?? 0} view`,
        action:
          selectedRow === "Not Verified" &&
          reconciliationData[0]?.not_verified ? (
            <Button
              label="Export"
              variant="primary"
              onClick={runExport}
              disabled={
                patienDataForExportStatus === "pending" ||
                reconciliationData[0]?.not_verified === 0
              }
              isLoading={patienDataForExportStatus === "pending"}
            />
          ) : (
            "View Export Option"
          ),
      },
    ],
  };

  const rowsFoundData = {
    title: "Rows Found",
    columns: ["", "Vendor"],
    data: [
      {
        label: "COUNT",
        pacs: examTypeCountsByDateAndFacility?.data?.length || 0,
      },
      ...(examTypeCountsByDateAndFacility?.data?.map((examType: any) => ({
        label: "EXAM TYPE : " + examType.exam_type,
        pacs: examType.count,
      })) || []),
    ],
  };
  const handleDataChange = (data: {
    startDate: string;
    endDate: string;
    facilityName: string | null;
    vendorId?: string | null;
  }) => {
    setFormDataArray((prev) => [...prev, data]);
    // Update selected vendor ID for other components
    setSelectedVendorId(data.vendorId || null);
  };

  const handleNewFormSubmit = () => {
    if (formDataArray.length > 0) {
      const latestData = formDataArray[formDataArray.length - 1];
      setSubmittedFormData(latestData); // Pass the latest data to DataAccordion
      
      // Only fetch reconciliation data when form is submitted - DON'T fetch patient data yet
      fetchReconciliationData(
        latestData.startDate,
        latestData.endDate,
        latestData.facilityName,
        latestData.vendorId || undefined
      );

      // Hide DataAccordion until a reconciliation row is clicked
      setShowDataAccordion(false);
      setSelectedRow(null);
      setMatchPercent(null);
    }
  };
  useEffect(() => {}, [submittedFormData]);

  // Reset handler for the parent
  const handleParentReset = () => {
    setFormDataArray([]);
    setSubmittedFormData(null);
    setPassDownVendor("");
    setSelectedVendorId(null);
    // Clear reconciliation data when form is reset
    clearReconciliationDataCache();
    // Reset selected row to clear table state
    setSelectedRow(null);
    // Hide DataAccordion on reset
    setShowDataAccordion(false);
    setMatchPercent(null);
    setDataVerified(null);
    setVerifiedLess100(false);
  };

  // Callback to refresh reconciliation data after verification updates
  const handleVerificationUpdate = async () => {
    if (submittedFormData) {
      // Refresh reconciliation data
      await fetchReconciliationData(
        submittedFormData.startDate,
        submittedFormData.endDate,
        submittedFormData.facilityName,
        submittedFormData.vendorId || undefined
      );
      
      // Keep DataAccordion visible with current filters after update
      // The DataAccordion will refresh its own data automatically
    }
  };
  return (
    <>
    <div className="px-3">
      <Heading
        label="Data Matching"
        variant="heading1"
        className=" mb-2 mt-4"
      />
      <Row>
        <Col xl={6}>
          <DataMatchingTable
            data={unmatchedData}
            title="Unmatched Data"
            changeViewExplorer={onSelectView}
          />
        </Col>
        <Col xl={6}>
          <DataMatchingTable
            data={matchedData}
            title="Matched Data"
            changeViewExplorer={onSelectView}
          />
        </Col>
      </Row>

      <DataMatchingForm
        ref={formRef}
        allFacilities={allFacilities}
        allExamGroups={allExamGroups}
        facility={facility}
        examGroupFromProps={examGroup}
        period={period}
        limit={limit}
        currentPage={currentPage}
        matchPercent={100}
        onFacilityChange={(fac) => {
          setPassDownFacility(fac?.label || "");
          setFacility("");
        }}
        onExamChange={(exam) => {
          setPassDownExamGroup(exam?.label || "");
          setExamGroup("");
        }}
        onVendorChange={(vendor) => {
          setPassDownVendor(vendor?.label || "");
          setSelectedVendorId(vendor?._id || null);
        }}
        onSubmit={handleNewFormSubmit}
        onDataChange={handleDataChange}
        onReset={handleParentReset}
      />

      {/* <MatchingResults
        title="Matching Results"
        facility={facility}
        examGroup={examGroup}
        period={period}
        onExport={runExport}
        passDownFacility={passDownFacility}
        passDownExamGroup={passDownExamGroup}
      /> */}

      <Row>
        {/* <Col md={6}>
          <ReconciliationBox
            title={rowsFoundData?.title}
            columns={rowsFoundData?.columns}
            data={rowsFoundData?.data}
          />
        </Col> */}
        <Col md={12}>
          {reconciliationDataStatus === "pending" ? (
            <ReconciliationSkeleton rows={7} />
          ) : (
            <RecTable
              title={reconciliationDataArray?.title}
              columns={reconciliationDataArray?.columns}
              data={reconciliationDataArray?.data}
              onRowClick={handleNewRowClick}
            />
          )}
        </Col>
        {/* <DataTable
          headers={matchingTableHeaders}
          data={patients}
          alertMessage="Correct Facility Name on PACS"
          alertPercentage={percentDataMatched}
          onRecordsUpdated={refreshViaForm}
        /> */}
      </Row>
      
         <DataAccordian
          matchPercent={matchPercent}
          onLimitChange={setLimit} 
          onPageChange={setCurrentPage} 
          formDataArray={submittedFormData} 
          verifiedLess100={verifiedLess100}
          verifiedData={dataVerified}
          shouldFetch={showDataAccordion} 
          onVerificationUpdate={handleVerificationUpdate} 
        />
     
      </div>
    </>
  );
};

export default DataMatching;
