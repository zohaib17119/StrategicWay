import React, { useEffect, useState } from "react";
import { Alert } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import Button from "src/components/common/Button";
import CustomSelect from "../CustomSelect";
import ItemsPerPageSelect from "./ItemsPerPageSelect";
import PaginationComponent from "src/components/Pagination";
import { useGds } from "src/hooks/form/useGds";
import PacsTableLoader from "src/components/SkeltonLoaders/PacsTableLoader";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import { useAppSelector, useAppDispatch } from "src/store";
import {
  setFacilityTableFacility,
  setFacilityTableVerificationFilter,
  setFacilityTableDateRange,
  setFacilityTableDebouncedFilters,
} from "src/store/apps/adminFilters";
import { useAdminFilterInit } from "src/hooks/useAppReloadDetection";
import SearchableSelect from "../SearchableSelect";

const FacilityTable = ({ name }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // Initialize reload detection
  useAdminFilterInit();

  // Get filters from Redux store
  const {
    facility,
    verificationFilter,
    dateRange,
    debouncedFilters,
  } = useAppSelector((state) => state.adminFilters.facilityTable);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dateError, setDateError] = useState(""); // Error for invalid date range
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [hasInitialLoad, setHasInitialLoad] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const [sortConfig, setSortConfig] = useState({
    key: null, // e.g. "patient_id"
    direction: null, // "asc" | "desc"
  });

  const {
    store: { allFacilities, pacsData, pacsDataCount },
    fetchAllFacilities,
    fetchPacsData,
  } = useGds();

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        await fetchAllFacilities();

        console.log("All facilities fetched:", allFacilities); // Debug log

        // Use the persisted filters for initial data fetch
        await fetchPacsData({
          startDate: dateRange.start,
          endDate: dateRange.end,
          page: currentPage,
          limit: itemsPerPage,
          facilityName:
            facility.label === "All Facilities" ? null : facility.label,
          verified: verificationFilter.value,
        });

        setHasInitialLoad(true);
      } catch (err) {
        console.error("Error fetching initial data:", err);
        setError("Failed to fetch initial data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (!hasInitialLoad) {
      fetchInitialData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debug effect to log when allFacilities changes
  useEffect(() => {
    console.log("All facilities updated:", allFacilities);
    console.log("Current facility selection:", facility);
    console.log("Facility object structure:", facility);
  }, [allFacilities, facility]);

  // Remove old sessionStorage effects - now handled by Redux

  // Helper to check if date range exceeds 93 days
  const isRangeExceedingLimit = (start, end) => {
    if (!start || !end) return false;
    const startDateObj = new Date(start);
    const endDateObj = new Date(end);
    const diffTime = endDateObj.getTime() - startDateObj.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return diffDays > 93;
  };

  // Debounce logic for filters
  useEffect(() => {
    const handler = setTimeout(() => {
      // Check for date validation only if both dates are provided
      if (
        dateRange.start &&
        dateRange.end &&
        new Date(dateRange.end) < new Date(dateRange.start)
      ) {
        setDateError("End date cannot be earlier than start date.");
        return; // Don't dispatch filters if dates are invalid
      }
      // Check for 93-day range
      if (
        dateRange.start &&
        dateRange.end &&
        isRangeExceedingLimit(dateRange.start, dateRange.end)
      ) {
        setDateError("Date range cannot exceed 93 days.");
        return; // Don't dispatch filters if range is too large
      }
      setDateError(""); // Clear the error

      // Always dispatch filters (even with empty dates) to allow facility/verification filtering
      dispatch(
        setFacilityTableDebouncedFilters({
          startDate: dateRange.start,
          endDate: dateRange.end,
          facilityName:
            facility.label === "All Facilities" ? null : facility.label,
          verified: verificationFilter.value,
        })
      );

      setCurrentPage(1);
    }, 2000);

    return () => clearTimeout(handler);
  }, [dateRange, facility, verificationFilter, dispatch]);

  // Fetch PACS data whenever debounced filters or pagination changes
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        await fetchPacsData({
          startDate: debouncedFilters.startDate,
          endDate: debouncedFilters.endDate,
          page: currentPage,
          limit: itemsPerPage,
          facilityName: debouncedFilters.facilityName,
          verified: debouncedFilters.verified,
        });
      } catch (err) {
        console.error("Error fetching PACS data:", err);
        setError("Failed to fetch data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    // Prevent API call if there is a date error
    if (dateError) {
      return;
    }

    // Make API calls if:
    // 1. Both dates are present and valid, OR
    // 2. hasInitialLoad is true (allow API calls even with "All" selections)
    const hasValidDates =
      debouncedFilters.startDate && debouncedFilters.endDate;

    if (hasInitialLoad && (hasValidDates || hasInitialLoad)) {
      fetchData();
    }
  }, [debouncedFilters, currentPage, itemsPerPage, hasInitialLoad, dateError]);

  const handleDateChange = (e, type) => {
    dispatch(
      setFacilityTableDateRange({
        ...dateRange,
        [type]: e.target.value,
      })
    );
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleLimitChange = (newLimit) => {
    setItemsPerPage(newLimit);
    setCurrentPage(1);
  };

  const startItem =
    pacsDataCount === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, pacsDataCount);

  const handleEditClick = async () => {
    try {
      setLoading(true);

      const pageData = await fetchPacsData({
        startDate: debouncedFilters.startDate,
        endDate: debouncedFilters.endDate,
        page: currentPage,
        limit: itemsPerPage,
        facilityName: debouncedFilters.facilityName,
        verified: debouncedFilters.verified,
      });
      const flattenedData = pageData?.payload?.data?.data;

      const headers = [
        "Patient Id",
        "Study Date",
        "Patient Name",
        "Date of Birth",
        "Exam Code",
        "Exam Desc",
        "Facility",
      ];
      navigate("/gds-robi", {
        state: {
          data: flattenedData,
          headers,
          fromFacilityLog: true,
        },
      });
    } catch (err) {
      console.error("Error fetching full PACS data:", err);
      setError("Failed to fetch full log.");
    } finally {
      setLoading(false);
    }
  };

  const handleViewLogClick = () => {
    navigate("/view-pacs-log", {
      state: {
        startDate: debouncedFilters.startDate,
        endDate: debouncedFilters.endDate,
        facilityName: debouncedFilters.facilityName,
        verified: debouncedFilters.verified,
        page: 1, // Always start with page 1
        limit: 100, // Total number of records
      },
    });
  };

  const verificationOptions = [
    { key: "all", label: "All", value: null },
    { key: "verified", label: "Verified", value: true },
    { key: "not-verified", label: "Not Verified", value: false },
  ];

  const handleSort = (columnKey) => {
    setSortConfig((prev) => {
      if (prev.key === columnKey) {
        const newDirection =
          prev.direction === "asc"
            ? "desc"
            : prev.direction === "desc"
              ? null
              : "asc";
        return {
          key: newDirection ? columnKey : null,
          direction: newDirection,
        };
      } else {
        return { key: columnKey, direction: "asc" };
      }
    });
  };
  const sortedData = React.useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return pacsData;

    return [...pacsData].sort((a, b) => {
      const valA = a[sortConfig.key] ?? "";
      const valB = b[sortConfig.key] ?? "";
      if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
      if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [pacsData, sortConfig]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1360px)");
    const handleResize = () => {
      setIsSmallScreen(mediaQuery.matches);
    };
    handleResize();
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  return (
    <>
      <div className="row p-0 m-0">
        <div className="col-md-12 p-0 m-0">

          {isSmallScreen ? (
            <div className={`${Styles.mainDiv}  pe-3`}>
              <div className={`${Styles.leftDiv}`}></div>

              <div
                className={`${Styles.rightDiv} ${isSmallScreen ? Styles.rightDivSmall : ""
                  }`}
              >
                <div className="d-flex justify-content-between w-100">
                  <Heading
                    label={name}
                    variant="heading3"
                    className={`${Styles.NoBreakText} mb-2 mt-4 px-3`}
                  />
                  <div className={`${Styles.rightDateRange}`}>
                    <div
                      className={`${Styles.DateRange} ${Styles.DateRangeInner} d-flex align-items-center  gap-3`}
                    >
                      <p className={Styles.NoBreakText}>Date Range</p>
                      <input
                        type="date"
                        className="form-control"
                        value={dateRange.start}
                        onChange={(e) => handleDateChange(e, "start")}
                      />
                      <input
                        type="date"
                        className="form-control"
                        value={dateRange.end}
                        onChange={(e) => handleDateChange(e, "end")}
                      />
                      {dateError && (
                        <div style={{ color: 'red', marginTop: 4, width: '100%' }}>{dateError}</div>
                      )}
                    </div>
                  </div>
                </div>

                <div className={Styles.middleLine}>
                  <div className={`${Styles.DateRangeInnerRight}`}>
                    <div>
                      <SearchableSelect
                        select_list={[
                          {
                            key: "default-facility",
                            label: "All Facilities",
                            _id: null,
                          },
                          ...allFacilities,
                        ]}
                        selectedItem={facility}
                        setSelectedItem={(a) => {
                          console.log("Facility selected:", a); // Debug log
                          console.log("Available facilities:", allFacilities); // Debug log
                          dispatch(setFacilityTableFacility(a));
                        }}
                        iconColor="black"
                        customClass="verificationSearchSelect"
                        isSearchable={true}
                        placeholder="Select Facility"
                      />
                    </div>

                    <div>
                      <CustomSelect
                        select_list={verificationOptions}
                        selectedItem={verificationFilter}
                        setSelectedItem={(a) =>
                          dispatch(setFacilityTableVerificationFilter(a))
                        }
                        iconColor="black"
                        customClass="verificationSelect"
                      />
                    </div>
                  </div>
                  <div className={`${Styles.rightButtons}`}>
                    <Button label="View Editor" onClick={handleEditClick} />
                    <Button
                      label="View Log"
                      variant="secondary"
                      onClick={handleViewLogClick}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={`${Styles.mainDiv}  pe-3`}>
              <div className={`${Styles.leftDiv}`}>
                <Heading
                  label={name}
                  variant="heading3"
                  className={`${Styles.NoBreakText} mb-2 mt-4 px-3`}
                />
              </div>

              <div className={`${Styles.rightDiv}`}>
                <div className={`${Styles.rightDateRange}`}>
                  <div
                    className={`${Styles.DateRange} ${Styles.DateRangeInner} d-flex align-items-center  gap-3`}
                  >
                    <p className={Styles.NoBreakText}>Date Range</p>
                    <input
                      type="date"
                      className="form-control"
                      value={dateRange.start}
                      onChange={(e) => handleDateChange(e, "start")}
                    />
                    <input
                      type="date"
                      className="form-control"
                      value={dateRange.end}
                      onChange={(e) => handleDateChange(e, "end")}
                    />
                    {dateError && (
                      <div style={{ color: 'red', marginTop: 4, width: '100%' }}>{dateError}</div>
                    )}
                  </div>

                  <div className={`${Styles.DateRangeInnerRight}`}>
                    <div>
                      <SearchableSelect
                        select_list={[
                          {
                            key: "default-facility",
                            label: "All Facilities",
                            _id: null,
                          },
                          ...allFacilities,
                        ]}
                        selectedItem={facility}
                        setSelectedItem={(a) => {
                          console.log("Facility selected (large screen):", a); // Debug log
                          console.log("Available facilities (large screen):", allFacilities); // Debug log
                          dispatch(setFacilityTableFacility(a));
                        }}
                        iconColor="black"
                        customClass="verificationSearchSelect"
                        isSearchable={true}
                        placeholder="Select Facility"
                      />
                    </div>

                    <div>
                      <CustomSelect
                        select_list={verificationOptions}
                        selectedItem={verificationFilter}
                        setSelectedItem={(a) =>
                          dispatch(setFacilityTableVerificationFilter(a))
                        }
                        iconColor="black"
                        customClass="verificationSelect"
                      />
                    </div>
                  </div>
                </div>

                <div className={`${Styles.rightButtons}`}>
                  <Button label="View Editor" onClick={handleEditClick} />
                  <Button
                    label="View Log"
                    variant="secondary"
                    onClick={handleViewLogClick}
                  />
                </div>
              </div>
            </div>
          )}

          <div
            className={`${Styles.ItemPagination} pe-3 text-end gaps-3 d-flex align-items-center justify-content-end`}
          >
            <ItemsPerPageSelect
              options={[5, 10, 25, 50]}
              selectedOption={itemsPerPage}
              setSelectedOption={handleLimitChange}
            />
            <span className="c-primary">{`${startItem}-${endItem} of ${pacsDataCount} items`}</span>
          </div>
        </div>
      </div>

      {loading ? (
        <table>
          <thead className={Styles.TableHead}>
            <tr>
              <th>
                <Heading
                  label="Patient Id"
                  variant={isSmallScreen ? "heading5" : "heading4"}
                  className="graphik-reg-i c-gray"
                />
              </th>
              <th>
                <Heading
                  label="Study Date"
                  variant={isSmallScreen ? "heading5" : "heading4"}
                  className="graphik-reg-i c-gray"
                />
              </th>
              <th>
                <Heading
                  label="Patient Name"
                  variant={isSmallScreen ? "heading5" : "heading4"}
                  className="graphik-reg-i c-gray"
                />
              </th>
              <th>
                <Heading
                  label="Date of Birth"
                  variant={isSmallScreen ? "heading5" : "heading4"}
                  className="graphik-reg-i c-gray"
                />
              </th>
              <th>
                <Heading
                  label="Exam Code"
                  variant={isSmallScreen ? "heading5" : "heading4"}
                  className="graphik-reg-i c-gray"
                />
              </th>
              <th>
                <Heading
                  label="Exam Desc"
                  variant={isSmallScreen ? "heading5" : "heading4"}
                  className="graphik-reg-i c-gray"
                />
              </th>
              <th>
                <Heading
                  label="Facility"
                  variant={isSmallScreen ? "heading5" : "heading4"}
                  className="graphik-reg-i c-gray"
                />
              </th>
            </tr>
          </thead>
          <PacsTableLoader rows={itemsPerPage} />
        </table>
      ) : error ? (
        <Alert variant="danger" className="mt-2">
          {error}
        </Alert>
      ) : pacsData?.length === 0 ? (
        <Alert variant="warning" className="mt-2">
          No data found
        </Alert>
      ) : (
        <div className={Styles.TableMainWrapper}>
          <table>
            <thead className={Styles.TableHead}>
              <tr>
                {[
                  { key: "patient_id", label: "Patient Id" },
                  { key: "study_date", label: "Study Date" },
                  { key: "patient_name", label: "Patient Name" },
                  { key: "patient_dob", label: "Date of Birth" },
                  { key: "exam_class", label: "Exam Code" },
                  { key: "exam_desc", label: "Exam Desc" },
                  { key: "facility_name", label: "Facility" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="d-flex align-items-center gap-1">
                      <Heading
                        label={col.label}
                        variant={isSmallScreen ? "heading5" : "heading4"}
                        className="graphik-reg-i c-gray"
                      />
                      <div className="d-flex flex-column lh-1">
                        <FaChevronUp
                          size={10}
                          color={
                            sortConfig.key === col.key &&
                              sortConfig.direction === "asc"
                              ? "black"
                              : "#ccc"
                          }
                        />
                        <FaChevronDown
                          size={10}
                          color={
                            sortConfig.key === col.key &&
                              sortConfig.direction === "desc"
                              ? "black"
                              : "#ccc"
                          }
                        />
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedData.map((record, index) => (
                <tr key={index}>
                  <td>
                    <Heading
                      label={record.patient_id || "N/A"}
                      variant={isSmallScreen ? "heading5" : "heading4"}
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Heading
                      label={
                        record.study_date
                          ? new Date(record.study_date).toLocaleString(
                            "en-US",
                            { timeZone: "America/New_York" }
                          )
                          : "N/A"
                      }
                      variant={isSmallScreen ? "heading5" : "heading4"}
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Heading
                      label={record.patient_name || "N/A"}
                      variant={isSmallScreen ? "heading5" : "heading4"}
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Heading
                      label={
                        record.patient_dob
                          ? new Date(record.patient_dob).toLocaleDateString(
                            "en-US"
                          )
                          : "N/A"
                      }
                      variant={isSmallScreen ? "heading5" : "heading4"}
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Heading
                      label={record.exam_class || "N/A"}
                      variant={isSmallScreen ? "heading5" : "heading4"}
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Heading
                      label={record.exam_desc || "N/A"}
                      variant={isSmallScreen ? "heading5" : "heading4"}
                      className="graphik-reg"
                    />
                  </td>
                  <td>
                    <Heading
                      label={record.facility_name || "N/A"}
                      variant={isSmallScreen ? "heading5" : "heading4"}
                      className="graphik-reg"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className={`row row-cols-12 my-3 text-end`}>
        <PaginationComponent
          currentPage={currentPage}
          setCurrentPage={handlePageChange}
          limit={itemsPerPage}
          total={pacsDataCount}
        />
      </div>
    </>
  );
};

export default FacilityTable;
