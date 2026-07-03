import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import CustumSelect from "../CustomSelect";
import IconButton from "src/components/common/IconButton";
import DiscrepencyScorecard from "src/components/Graphs/DiscrepencyScorecard";
import GraphModal from "../ConversationLogs/Components/Graphs/GraphModal";
import { BsArrowsFullscreen } from "react-icons/bs";
import { useGds } from "src/hooks/form/useGds";

import { useRobiAi } from "src/hooks/useRobiAi";
import DiscrepancyChartLoader from "src/components/SkeltonLoaders/DiscrepancyChartLoader";

const DiscrepencyCard = ({ setShow, show }) => {
  const {
    start_date,
    end_date,
    facility_name,
    handleScorecardFacilityNameChange,
  } = useRobiAi();

  // Function to get date range from first day of previous month to today (timezone-safe)
  const getPreviousMonthToTodayRange = () => {
    // Use local date to get current date accurately
    const today = new Date();
    console.log("Today's date object:", today); // Debug log
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth(); // 0-indexed
    const currentDay = today.getDate();
    console.log("Current year:", currentYear, "Current month:", currentMonth + 1, "Current day:", currentDay); // Debug log
    
    // Get first day of previous month
    const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const yearForPreviousMonth = currentMonth === 0 ? currentYear - 1 : currentYear;
    
    // Create dates
    const startDate = new Date(yearForPreviousMonth, previousMonth, 1);
    const endDate = new Date(currentYear, currentMonth, currentDay);
    
    // Format dates
    const formatDate = (date: Date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    const formattedStartDate = formatDate(startDate);
    const formattedEndDate = formatDate(endDate);
    console.log("Formatted start date:", formattedStartDate, "Formatted end date:", formattedEndDate); // Debug log
    
    return {
      startDate: formattedStartDate,
      endDate: formattedEndDate
    };
  };

  const dateRange = getPreviousMonthToTodayRange();
  const [startDate, setStartDate] = useState(start_date || dateRange.startDate);
  const [endDate, setEndDate] = useState(end_date || dateRange.endDate);
  const [debounceTimer, setDebounceTimer] = useState(null);
  const [graphData, setGraphData] = useState([]);
  const [selectedFacility, setSelectedFacility] = useState(
    facility_name
      ? facility_name
      : { key: "all-facilities", label: "All Facilities", _id: null }
  );
  const [loading, setLoading] = useState(false); // Loader state
  const [dateError, setDateError] = useState(false); // Error state for invalid date range

  const {
    store: {
      allFacilities,
      DiscrepancyChartData,
      disrepancyChartDataStatus,
      dashboardStartDate,
      dashboardEndDate, 
      DashboardVendorId
    },
    fetchAllFacilities,
    getDescripencyChart,
  } = useGds();

  const validateAndFetchData = async () => {
    if (!startDate || !endDate || !selectedFacility) {
      toast.error(
        "Please fill all fields: start date, end date, and facility."
      );
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end < start) {
      setDateError(true); // Set error state
      toast.error("End date cannot be earlier than start date.");
      return;
    }

    setDateError(false); // Clear error state
    setLoading(true); // Start loader
    try {
      const facilityName =
        selectedFacility.label === "All Facilities"
          ? null
          : selectedFacility.label;
      await getDescripencyChart(dashboardStartDate, dashboardEndDate, facilityName, DashboardVendorId);
    } catch (error) {
      console.error("Error fetching patient verification stats:", error);
    } finally {
      setLoading(false); // Stop loader
    }
  };
console.log( dashboardStartDate, dashboardEndDate);
  useEffect(() => {
    if (startDate && endDate && selectedFacility) {
      if (debounceTimer) clearTimeout(debounceTimer);

      const timer = setTimeout(() => {
        validateAndFetchData();
      }, 5000); // Debounce for 2 seconds

      setDebounceTimer(timer);
    }

    return () => debounceTimer && clearTimeout(debounceTimer);
  }, [dashboardStartDate, dashboardEndDate, selectedFacility, DashboardVendorId]);

  useEffect(() => {
    setGraphData(DiscrepancyChartData?.data || []);
  }, [DiscrepancyChartData]);

  const transformedData = graphData?.map((item) => {
    return {
      name: item?.date,
      match_per: item?.match_per,
      disc_per: item?.disc_per,
    };
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        await fetchAllFacilities();
      } catch (error) {
        console.error("Error fetching facilities:", error);
      }
    };

    fetchData();
  }, []);

  // Fetch data on component mount with default dates
  useEffect(() => {
    if (startDate && endDate && selectedFacility) {
      validateAndFetchData();
    }
  }, []);

  // Force update dates to ensure we have current date
  useEffect(() => {
    const currentDateRange = getPreviousMonthToTodayRange();
    if (!start_date) {
      setStartDate(currentDateRange.startDate);
    }
    if (!end_date) {
      setEndDate(currentDateRange.endDate);
    }
  }, [start_date, end_date]);

  useEffect(() => {
    if (DiscrepancyChartData?.data) {
      const sortedData = [...DiscrepancyChartData.data].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setGraphData(sortedData);
    }
  }, [DiscrepancyChartData]);
  return (
    <>
      <div className="MarginTopwhenIsResponsive d-flex flex-column gap-2 bg-transparent h-100">
        <div className={Styles.scorecardGraphBox}>
          <IconButton
            icon={<BsArrowsFullscreen fontSize={22} />}
            onClick={() => setShow(true)}
            content="Full Screen"
            customClass="adjustThePadding"
            className={Styles.enlargeIcon}
            tooltipPlacement="auto"
            iconFontSize="f30"
          />

          <div className="text-center mb-3">
            <Heading label="DISCREPANCY DETAILS" variant="heading2" />
          </div>
          <div className={`dflexCenter w-100 ${Styles.addPadding}`}>
            <div
              className={`${Styles.discContent} ${Styles.scorecardContent} `}
            >
              <div className="dflexCenter gap-2 py-2 px-3">
                <Heading label="Discrepancy Trend" variant="heading3" />
                <div className="px-3">
                  <CustumSelect
                    select_list={[
                      {
                        key: "all-facilities",
                        label: "All Facilities",
                        _id: null,
                      },
                      ...allFacilities,
                    ]}
                    selectedItem={selectedFacility}
                    setSelectedItem={(facility: any) => {
                      setSelectedFacility(facility);
                      handleScorecardFacilityNameChange(facility);
                    }}
                    customClass="facilityDropdown"
                  />
                </div>
                {/* <div
                  className={`${Styles.scorecardFilterSelecter ||
                    ""} d-flex align-items-center gap-2`}
                >
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      handleScorecardStartDateChange(e);
                    }}
                  />
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      handleScorecardEndDateChange(e);
                    }}
                  />
                </div> */}
              </div>
              {dateError && (
                <div style={{ color: "red", marginTop: "5px" }}>
                  End date cannot be earlier than start date.
                </div>
              )}
              {disrepancyChartDataStatus === "pending" ? (
               <DiscrepancyChartLoader />
              ) : transformedData?.length > 0 ? (
                <DiscrepencyScorecard
                  data={transformedData}
                  customizedDots={true}
                  height={260}
                  unit="%"
                  twoLines={true}
                  threeLines={false}
                />
              ) : (
                <div className="text-center py-5">No data to display</div>
              )}
            </div>
          </div>
        </div>
      </div>
      <GraphModal
        Graph={
          <DiscrepencyScorecard
            data={transformedData}
            customizedDots={true}
            height={260}
            unit="%"
            twoLines={true}
            threeLines={false}
          />
        }
        show={show}
        name="Discrepancy Trend"
        setShow={setShow}
      />
    </>
  );
};

export default DiscrepencyCard;
