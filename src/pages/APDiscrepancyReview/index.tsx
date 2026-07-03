import React, { useEffect, useState, useMemo } from "react";
import styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import { useGds } from "src/hooks/form/useGds";
import Loader from "src/components/Loader";
import { RootState, useAppSelector, store } from "src/store";
import CustomSelect from "../Admin/AdminHome/Components/CustomSelect";
import PaginationComponent from "src/components/Pagination";
import { format, startOfDay, endOfDay } from "date-fns";
import { Modal } from "react-bootstrap";
import SummeryMatchingForm from "./SummaryMatchigForm";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { resetSummaryReportForExport } from "src/store/apps/Gds";

interface DiscrepancyRow {
  _id: string;
  UUID: string;
  study_date: string;
  exam_class: string;
  exam_desc: string;
  facility_name: string;
  patient_id: string;
  patient_name: string;
  examiner: string;
  price: number;
  stat_price?: number;
  count: number;
}
interface SummeryApiResponse {
  data: DiscrepancyRow[];
  total: number;
  page: number;
}
interface DailySummary {
  day: string;
  discrepancies: number;
  discrepancies_count: number;
  invoiced: number;
  invoiced_count: number;
  verified: number;
  verified_count: number;
}
interface TotalsSummary {
  discrepancies: number;
  discrepancies_count: number;
  invoiced: number;
  invoiced_count: number;
  verified: number;
  verified_count: number;
}

const limitOptions = [
  { label: "10", value: 10 },
  { label: "25", value: 25 },
  { label: "50", value: 50 },
  { label: "100", value: 100 },
] as const;

const discrepancyFilterOptions = [
  { label: "All", value: "all" },
  { label: "With Discrepancy", value: "with" },
  { label: "Without Discrepancy", value: "without" },
] as const;
type DiscrepancyFilter = typeof discrepancyFilterOptions[number]["value"];

const APDiscrepancyReview: React.FC = () => {
  const {
    store: {
      newSummeryReportDetails,
      newSummeryReport,
    },
    fetchSummaryReportDetailsForExport,
    getNewSummaryReportDetails,
  } = useGds();

  const status = useAppSelector((s: RootState) => s.gds.SummeryStatus);
  const exportStatus = useAppSelector(
    (s: RootState) => s.gds.summeryReportDetailsForExportStatus
  );
  const dispatch = useDispatch();
  const [rows, setRows] = useState<DiscrepancyRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState<number>(limitOptions[0].value);
  const [totalRecords, setTotalRecords] = useState(0);
  const [grandTotalAmount, setGrandTotalAmount] = useState(0);
  const [isCalculatingGrandTotal, setIsCalculatingGrandTotal] = useState(false);
  const [period, setPeriod] = useState("-");
  const [showModal, setShowModal] = useState(false);
  const [activeStart, setActiveStart] = useState<string | null>(null);
  const [activeEnd, setActiveEnd] = useState<string | null>(null);
  const [activeVerified, setActiveVerified] = useState<boolean | undefined>();
  const [isFromGrandTotal, setIsFromGrandTotal] = useState(false);
  const [originalStartDate, setOriginalStartDate] = useState<string>("");
  const [originalEndDate, setOriginalEndDate] = useState<string>("");
  const [formStartDate, setFormStartDate] = useState<string>("");
  const [formEndDate, setFormEndDate] = useState<string>("");
  const [discrepancyFilter, setDiscrepancyFilter] = useState<DiscrepancyFilter>(
    "all"
  );
  const [selectedExamClass, setSelectedExamClass] = useState<string | null>(
    "all"
  );
  const [selectedEmail, setSelectedEmail] = useState<string | null>("all");
  const [selectedVendorId, setSelectedVendorId] = useState<string | null>(null);
  const handleExamClassChange = (examClass: string | null) =>
    setSelectedExamClass(examClass);
  const handleEmailChange = (email: string | null) =>
    setSelectedEmail(email);
  const handleVendorChange = (vendorId: string | null) =>
    setSelectedVendorId(vendorId);

  useEffect(() => {
    if (status === "pending") {
      setLoading(true);
      return;
    }
    setLoading(false);

    const payload: SummeryApiResponse | undefined =
      (newSummeryReportDetails as any)?.data &&
        Array.isArray((newSummeryReportDetails as any).data)
        ? (newSummeryReportDetails as SummeryApiResponse)
        : (newSummeryReportDetails as any)?.data;

    if (!payload || !Array.isArray(payload.data)) return;

    setRows(payload.data);
    setTotalRecords(payload.total ?? payload.data.length);
    setCurrentPage(payload.page ?? 1);
  }, [status, newSummeryReportDetails]);

  useEffect(() => {
    if (!activeStart || !activeEnd) return;
    getNewSummaryReportDetails(
      activeStart,
      activeEnd,
      currentPage,
      limit,
      activeVerified,
      selectedExamClass,
      selectedVendorId
    );
  }, [
    activeStart,
    activeEnd,
    activeVerified,
    currentPage,
    limit,
    selectedExamClass,
    selectedVendorId,
  ]); const PageTotalAmount = useMemo(
    () => rows.reduce((a, r) => a + (r.price + r?.stat_price), 0),
    [rows]
  );

  const calculateGrandTotal = async (
    start: string,
    end: string,
    verified?: boolean
  ) => {
    try {
      setIsCalculatingGrandTotal(true);

      await fetchSummaryReportDetailsForExport(
        start,
        end,
        1,
        40_000,
        verified,
        selectedExamClass,
        selectedVendorId
      );

      let attempts = 0;
      const maxAttempts = 30;
      while (attempts < maxAttempts) {
        await new Promise((r) => setTimeout(r, 200));
        attempts += 1;

        const { gds } = store.getState() as RootState;
        if (gds.summeryReportDetailsForExportStatus === "success") {
          const allData = normaliseExportData(
            gds.summeryReportDetailsForExport
          );
          const total = allData.reduce(
            (sum, record) => sum + (record.price + record?.stat_price),
            0
          );
          setGrandTotalAmount(total);
          return;
        }
      }

      setGrandTotalAmount(0);
    } catch (error) {
      console.error("Error calculating grand total:", error);
      setGrandTotalAmount(0);
    } finally {
      setIsCalculatingGrandTotal(false);
    }
  };

  const handleDailyClick = (day: string, verified?: boolean) => {
    // Check if day is in yyyy-mm-dd format (simple regex)
    const isISODate = /^\d{4}-\d{2}-\d{2}$/.test(day);
    const startISO = isISODate
      ? day
      : format(startOfDay(new Date(day)), "yyyy-MM-dd");
    const endISO = isISODate
      ? day
      : format(endOfDay(new Date(day)), "yyyy-MM-dd");

    // For daily clicks, don't add +1 to end date - use the actual day
    setActiveStart(startISO);
    setActiveEnd(endISO);
    setActiveVerified(verified);
    setCurrentPage(1);
    setShowModal(true);
    setIsFromGrandTotal(false);
    // For daily clicks, calculate the grand total from actual records
    calculateGrandTotal(startISO, endISO, verified);
  };

  const handleGrandTotalClick = (verified?: boolean) => {
    if (!formStartDate || !formEndDate) return;

    // If the date is already in yyyy-MM-dd format, use as is, else format
    const isISODate = /^\d{4}-\d{2}-\d{2}$/.test(formStartDate);
    const startISO = isISODate
      ? formStartDate
      : format(startOfDay(new Date(formStartDate)), "yyyy-MM-dd");

    const isISODateEnd = /^\d{4}-\d{2}-\d{2}$/.test(formEndDate);
    const endISO = isISODateEnd
      ? formEndDate
      : format(endOfDay(new Date(formEndDate)), "yyyy-MM-dd");

    // Store original dates for export display
    setOriginalStartDate(startISO);
    setOriginalEndDate(endISO);

    // Add +1 day to end date for API calls when coming from grand total
    const endDate = new Date(endISO);
    endDate.setDate(endDate.getDate() + 1);
    const endISOPlus1 = endDate.toISOString().split('T')[0];

    setActiveStart(startISO);
    setActiveEnd(endISOPlus1);
    setActiveVerified(verified);
    setCurrentPage(1);
    setShowModal(true);
    setIsFromGrandTotal(true);

    // Set grand total directly from totalsSummary instead of calculating
    if (totalsSummary) {
      if (verified === true) {
        setGrandTotalAmount(totalsSummary.verified);
      } else if (verified === false) {
        setGrandTotalAmount(totalsSummary.discrepancies);
      } else {
        setGrandTotalAmount(totalsSummary.invoiced);
      }
    }
  };

  const handleDateRangeChange = (startDate: string, endDate: string) => {
    setFormStartDate(startDate);
    setFormEndDate(endDate);
  };

  const closeModal = () => {
    setShowModal(false);
    setActiveStart(null);
    setActiveEnd(null);
    setActiveVerified(undefined);
    setIsFromGrandTotal(false);
    setOriginalStartDate("");
    setOriginalEndDate("");
    setGrandTotalAmount(0);
    setIsCalculatingGrandTotal(false);
    dispatch(resetSummaryReportForExport());
    setRows([]);
  };

  const buildCsvRow = (cols: (string | number)[]) => cols.join(",");

  const exportToCSV = () => {
    // Format date as yyyy-MM-dd in UTC to avoid timezone issues
    const formatDate = (date: string) => {
      const d = new Date(date);
      const year = d.getUTCFullYear();
      const month = String(d.getUTCMonth() + 1).padStart(2, "0");
      const day = String(d.getUTCDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    const csvLines: string[] = [];

    csvLines.push("Daily Summary");
    csvLines.push(
      buildCsvRow([
        "S no",
        "Date",
        "Discrepancies",
        "Disc Count",
        "Invoiced",
        "Inv Count",
        "Verified",
        "Ver Count",
      ])
    );

    filteredDailySummary.forEach((d) =>
      csvLines.push(
        buildCsvRow([
          filteredDailySummary.indexOf(d) + 1,
          formatDate(d.day),
          d.discrepancies,
          d.discrepancies_count,
          d.invoiced,
          d.invoiced_count,
          d.verified,
          d.verified_count,
        ])
      )
    );

    const totals = filteredDailySummary.reduce(
      (acc, d) => ({
        discrepancies: acc.discrepancies + d.discrepancies,
        discrepancies_count: acc.discrepancies_count + d.discrepancies_count,
        invoiced: acc.invoiced + d.invoiced,
        invoiced_count: acc.invoiced_count + d.invoiced_count,
        verified: acc.verified + d.verified,
        verified_count: acc.verified_count + d.verified_count,
      }),
      {
        discrepancies: 0,
        discrepancies_count: 0,
        invoiced: 0,
        invoiced_count: 0,
        verified: 0,
        verified_count: 0,
      }
    );

    csvLines.push("");
    csvLines.push("Grand Totals");
    csvLines.push(
      buildCsvRow([
        "Total Discrepancies",
        "Total Disc Count",
        "Total Invoiced",
        "Total Inv Count",
        "Total Verified",
        "Total Ver Count",
      ])
    );
    csvLines.push(
      buildCsvRow([
        totals.discrepancies,
        totals.discrepancies_count,
        totals.invoiced,
        totals.invoiced_count,
        totals.verified,
        totals.verified_count,
      ])
    );

    if (rows.length) {
      csvLines.push("");
      csvLines.push("Detail Records");
      csvLines.push(
        buildCsvRow([
          "UUID",
          "Study Date",
          "Exam Class",
          "Exam Description",
          "Facility Name",
          "Patient Name",
          "Examiner",
          "Price",
          "Count",
          "Total Amount",
        ])
      );
      rows.forEach((r) =>
        csvLines.push(
          buildCsvRow([
            `"${r.UUID}"`,
            formatDate(r.study_date),
            r.exam_class,
            r.exam_desc,
            r.facility_name,
            r.patient_name,
            r.examiner,
            r.price,
            r.count,
            r.price.toFixed(2),
          ])
        )
      );
    }

    const blob = new Blob([csvLines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(blob),
      download: "discrepancy_review.csv",
    }).click();
  };

  const exportModalToExcel = async () => {
    try {
      setIsExporting(true);

      let grandTotal = 0;
      let allData: DiscrepancyRow[] = [];

      // Previous logic (kept for reference, not used for export value)
      if (isFromGrandTotal && totalsSummary) {
        if (activeVerified === true) {
          grandTotal = totalsSummary.verified;
        } else if (activeVerified === false) {
          grandTotal = totalsSummary.discrepancies;
        } else {
          grandTotal = totalsSummary.invoiced;
        }
        allData = await fetchAllDataForExport();
      } else {
        allData = await fetchAllDataForExport();
        grandTotal = allData.reduce((sum, record) => sum + record.price, 0);
      }

      // For export, always use the modal's grandTotalAmount
      const exportGrandTotal = grandTotalAmount;

      if (!allData.length) {
        toast.error(
          "No data to export. Please check your filters and try again.",
          {
            position: "top-right",
            autoClose: 3000,
          }
        );
        return;
      }

      const formatDate = (date: string) => {
        const d = new Date(date);
        const month = String(d.getUTCMonth() + 1).padStart(2, "0");
        const day = String(d.getUTCDate()).padStart(2, "0");
        const year = String(d.getUTCFullYear());
        return `${year}-${month}-${day}`;
      };

      const csvLines: string[] = [];
      csvLines.push("Detail Records Export");
      csvLines.push("");
      csvLines.push(
        buildCsvRow([
          "S.No",
          "UUID",
          "Study Date",
          "Exam Class",
          "Exam Description",
          "Facility Name",
          "Patient Name",
          "Examiner",
          "Price",
          "Count",
          "Total Amount",
        ])
      );

      allData.forEach((r, idx) => {
        const serialNumber = idx + 1;
        const total = r.price;
        csvLines.push(
          buildCsvRow([
            serialNumber,
            `"${r.UUID}"`,
            formatDate(r.study_date),
            `"${r.exam_class}"`,
            `"${r.exam_desc}"`,
            `"${r.facility_name}"`,
            `"${r.patient_name}"`,
            `"${r.examiner}"`,
            r.price.toFixed(2),
            r.count,
            total.toFixed(2),
          ])
        );
      });

      csvLines.push("");
      csvLines.push("Summary Information");
      csvLines.push(buildCsvRow(["Total Records", allData.length]));
      csvLines.push(buildCsvRow(["Grand Total", `$${exportGrandTotal.toFixed(2)}`]));
      csvLines.push(buildCsvRow(["Export Date", new Date().toLocaleString()]));

      // For Grand Total exports, use original dates. For daily exports, show the actual date.
      const displayStartDate = isFromGrandTotal ? originalStartDate : activeStart;
      const displayEndDate = isFromGrandTotal ? originalEndDate : activeEnd;

      csvLines.push(
        buildCsvRow(["Date Range", `${displayStartDate} to ${displayEndDate}`])
      );
      csvLines.push(
        buildCsvRow([
          "Filter",
          activeVerified === true
            ? "Verified Only"
            : activeVerified === false
              ? "Discrepancies Only"
              : "Invoiced Records",
        ])
      );

      const BOM = "\uFEFF";
      const csvContent = BOM + csvLines.join("\r\n");
      const blob = new Blob([csvContent], {
        type: "application/vnd.ms-excel;charset=utf-8;",
      });

      const fileName = `detail_records_complete_${format(
        new Date(),
        "yyyy-MM-dd"
      )}.xls`;
      Object.assign(document.createElement("a"), {
        href: URL.createObjectURL(blob),
        download: fileName,
      }).click();

      toast.success(`Successfully exported ${allData.length} records`, {
        position: "top-right",
        autoClose: 4000,
      });
    } catch (error) {
      console.error("Export failed:", error);
      toast.error("Export failed. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setIsExporting(false);
    }
  };

  const fetchAllDataForExport = async (): Promise<DiscrepancyRow[]> => {
    if (!activeStart || !activeEnd) return [];

    // For grand total exports, use original dates for API call
    // For daily exports, use the active dates as-is
    const exportStartDate = isFromGrandTotal ? originalStartDate : activeStart;
    const exportEndDate = isFromGrandTotal ? originalEndDate : activeEnd;

    await fetchSummaryReportDetailsForExport(
      exportStartDate,
      exportEndDate,
      1,
      40_000,
      activeVerified,
      selectedExamClass,
      selectedVendorId
    );

    let attempts = 0;
    const maxAttempts = 30; // 30 × 200 ms ≈ 6 s
    while (attempts < maxAttempts) {
      await new Promise((r) => setTimeout(r, 200));
      attempts += 1;

      const { gds } = store.getState() as RootState; // ← always fresh
      if (gds.summeryReportDetailsForExportStatus === "success") {
        return normaliseExportData(gds.summeryReportDetailsForExport);
      }
    }

    toast.error("Export timed out. Please try again.");
    return [];
  };

  const normaliseExportData = (raw: any): DiscrepancyRow[] => {
    if (Array.isArray(raw)) return raw;
    if (raw?.data?.data && Array.isArray(raw.data.data)) return raw.data.data;
    if (raw?.data && Array.isArray(raw.data)) return raw.data;
    if (Array.isArray(raw?.data?.[0]?.data)) return raw.data[0].data;
    return [];
  };

  const dailySummary: DailySummary[] =
    (newSummeryReport?.[0] as any)?.daily ?? [];
  const totalsSummary: TotalsSummary | null =
    (newSummeryReport?.[0] as any)?.total?.[0] ?? null;

  const filteredDailySummary = useMemo(() => {
    switch (discrepancyFilter) {
      case "with":
        return dailySummary.filter((d) => d.discrepancies > 0);
      case "without":
        return dailySummary.filter((d) => d.discrepancies === 0);
      default:
        return dailySummary;
    }
  }, [dailySummary, discrepancyFilter]);

  const startRecord = (currentPage - 1) * limit + 1;
  const endRecord = Math.min(currentPage * limit, totalRecords);

  return (
    <>
      <div className={styles.topHeader}>
        <SummeryMatchingForm
          page={currentPage}
          limit={limit}
          onSubmit={(f) => setPeriod(f)}
          onExamClassChange={handleExamClassChange}
          onDateRangeChange={handleDateRangeChange}
          onEmailChange={handleEmailChange}
          onVendorChange={handleVendorChange}
        />
      </div>

      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.header}>
            <Heading
              label="AP Discrepancy Review"
              variant="heading1"
              className="c-white"
            />
            {dailySummary.length !== 0 && (
              <Button label="Export" variant="rounded" onClick={exportToCSV} />
            )}
          </div>

          {loading ? (
            <Loader />
          ) : (
            <div className={styles.summaryBody}>
              <div className={styles.details}>
                Period:&nbsp;<strong>{period}</strong>
              </div>
              {totalsSummary && (
                <div className={styles.summaryDiv}>
                  <Heading
                    label="Grand Totals"
                    variant="heading2"
                    className={styles.sectionTitle}
                  />
                  <table className={styles.totalTable}>
                    <thead>
                      <tr>
                        <th>Total Discrepancies</th>
                        <th>Total Disc Count</th>
                        <th>Total Invoiced</th>
                        <th>Total Inv Count</th>
                        <th>Total Verified</th>
                        <th>Total Ver Count</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td
                          className={styles.linkish}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleGrandTotalClick(false);
                          }}
                        >
                          <span>
                            <h6>${totalsSummary.discrepancies}</h6>
                            <p>View</p>
                          </span>
                        </td>
                        <td>{totalsSummary.discrepancies_count}</td>
                        <td
                          className={styles.linkish}
                          onClick={() => handleGrandTotalClick()}
                        >
                          <span>
                            <h6>${totalsSummary.invoiced}</h6>
                            <p>View</p>
                          </span>
                        </td>
                        <td>{totalsSummary.invoiced_count}</td>
                        <td
                          className={styles.linkish}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleGrandTotalClick(true);
                          }}
                        >
                          <span>
                            <h6>${totalsSummary.verified}</h6>
                            <p>View</p>
                          </span>
                        </td>
                        <td>{totalsSummary.verified_count}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {filteredDailySummary.length > 0 && (
                <>
                  <div className="row align-items-center justify-content-between my-4">
                    <div className="col-3">
                      <Heading
                        label="Daily Summary"
                        variant="heading2"
                        className={styles.sectionTitle}
                      />
                    </div>
                    {dailySummary.length > 0 && (
                      <div className="col-3">
                        <CustomSelect
                          select_list={discrepancyFilterOptions}
                          selectedItem={
                            discrepancyFilterOptions.find(
                              (o) => o.value === discrepancyFilter
                            )!
                          }
                          setSelectedItem={(o) =>
                            setDiscrepancyFilter(o.value as DiscrepancyFilter)
                          }
                          customClass="matchingSelect"
                        />
                      </div>
                    )}
                  </div>
                  <div className={styles.dailySummaryTableContainer}>
                    <table
                      className={`${styles.table} ${styles.dailySummaryHeaderTable}`}
                    >
                      <thead>
                        <tr>
                          <th>S no</th>
                          <th>Date</th>
                          <th>Discrepancies</th>
                          <th>Disc Count</th>
                          <th>Invoiced</th>
                          <th>Inv Count</th>
                          <th>Verified</th>
                          <th>Ver Count</th>
                        </tr>
                      </thead>
                    </table>

                    <div className={styles.dailySummaryTableBodyContainer}>
                      <table
                        className={`${styles.table} ${styles.dailySummaryBodyTable}`}
                      >
                        <tbody>
                          {filteredDailySummary.map((d) => (
                            <tr
                              key={d.day}
                              className={
                                d.discrepancies > 0 ? styles.DiscrepancyRow : ""
                              }
                            >
                              <td>{filteredDailySummary.indexOf(d) + 1}</td>
                              <td
                                className={styles.linkish}
                                onClick={() => handleDailyClick(d.day)}
                              >
                                <span>
                                  <h6>
                                    {
                                      new Date(d.day)
                                        .toISOString()
                                        .split("T")[0]
                                    }
                                  </h6>
                                  <p>View</p>
                                </span>
                              </td>
                              <td
                                className={styles.linkish}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDailyClick(d.day, false);
                                }}
                              >
                                <span>
                                  <h6>${d.discrepancies}</h6>
                                  <p>View</p>
                                </span>
                              </td>
                              <td>{d.discrepancies_count}</td>
                              <td
                                className={styles.linkish}
                                onClick={() => handleDailyClick(d.day)}
                              >
                                <span>
                                  <h6>${d.invoiced}</h6>
                                  <p>View</p>
                                </span>
                              </td>
                              <td>{d.invoiced_count}</td>
                              <td
                                className={styles.linkish}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDailyClick(d.day, true);
                                }}
                              >
                                <span>
                                  <h6>${d.verified}</h6>
                                  <p>View</p>
                                </span>
                              </td>
                              <td>{d.verified_count}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <Modal
        size="xl"
        scrollable
        backdrop="static"
        centered
        show={showModal}
        onHide={closeModal}
      >
        <Modal.Header closeButton>
          <Modal.Title>Detail Records</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="row align-items-center justify-content-between">
            <div className="col-3">
              {!loading && (
                <Button
                  label={isExporting ? "Exporting..." : "Export All to Excel"}
                  variant="rounded"
                  onClick={exportModalToExcel}
                  className="ms-auto me-3"
                  disable={isExporting || exportStatus === "pending" || loading}
                />
              )}
            </div>
            <div className="col-3 my-3">
              <CustomSelect
                select_list={limitOptions}
                selectedItem={limitOptions.find((o) => o.value === limit)!}
                setSelectedItem={(o) => {
                  setLimit(o.value);
                  setCurrentPage(1);
                }}
                customClass="matchingSelect"
              />
            </div>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <>
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-2">
                <div className="mb-2 mb-md-0 text-muted small">
                  Records {startRecord}-{endRecord} of {totalRecords}
                </div>
                <div className="text-end">
                  <span className="fw-semibold">
                    Page Total:{" "}
                    <span className="text-success">
                      ${PageTotalAmount.toFixed(2)}
                    </span>
                  </span>
                  <span className="ms-3 fw-semibold">
                    Grand Total:{" "}
                    <span className="text-primary">
                      {isCalculatingGrandTotal
                        ? "Calculating..."
                        : `$${grandTotalAmount.toFixed(2)}`}
                    </span>
                  </span>
                </div>
              </div>

              <div
                className={`${styles.detailTableContainer} table-responsive`}
              >
                <table
                  className={`table table-striped table-hover align-middle ${styles.table} ${styles.detailHeaderTable}`}
                >
                  <thead className="table-light">
                    <tr>
                      <th>S.No</th>
                      <th>Date</th>
                      <th>Exam Class</th>
                      <th>Exam Description</th>
                      <th>Facility</th>
                      <th>Patient</th>
                      <th>Examiner</th>
                      <th>Price</th>
                      <th>Stat Price</th>
                      <th>Count</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={11}
                          className="text-center py-4 text-muted"
                        >
                          No records found.
                        </td>
                      </tr>
                    ) : (
                      rows.map((r, idx) => {
                        const serialNumber =
                          (currentPage - 1) * limit + idx + 1;
                        const total = r.price + (r?.stat_price || 0);
                        return (
                          <tr key={r._id}>
                            <td>{serialNumber}</td>
                            <td>
                              {
                                new Date(r.study_date)
                                  .toISOString()
                                  .split("T")[0]
                              }
                            </td>
                            <td>{r.exam_class}</td>
                            <td className="text-break">{r.exam_desc}</td>
                            <td className="text-break">{r.facility_name}</td>
                            <td className="text-break">{r.patient_name}</td>
                            <td>{r.examiner}</td>
                            <td>${r.price.toFixed(2)}</td>
                            <td>
                              {typeof r.stat_price === "number"
                                ? `$${r.stat_price.toFixed(2)}`
                                : "-"}
                            </td>
                            <td>{r.count}</td>
                            <td>${total.toFixed(2)}</td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              <div className="d-flex justify-content-center align-items-center mt-3 gap-2">
                <PaginationComponent
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  limit={limit}
                  total={totalRecords}
                />

              </div>
            </>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default APDiscrepancyReview;
