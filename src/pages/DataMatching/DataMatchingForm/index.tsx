// =============================================================
//  DataMatchingForm.tsx  (forwardRef to expose submit())
// =============================================================
import React, {
  useEffect,
  useState,
  forwardRef,
} from "react";
import Styles from "../styles.module.scss";
import Button from "src/components/common/Button";
import { useGds } from "src/hooks/form/useGds";
import SearchableSelect from "src/pages/Admin/AdminHome/Components/SearchableSelect";

export interface DataMatchingFormHandle {
  submit: () => void;
}

interface Facility {
  id: string;
  label: string;
  value: string;
}
interface ExamGroup {
  id: string;
  label: string;
  value: string;
}

interface Props {
  allFacilities?: Facility[];
  allExamGroups?: ExamGroup[];
  facility?: string;
  examGroupFromProps?: string;
  limit?: number;
  currentPage?: number;
  matchPercent?: number;
  period?: string | { startDate: string; endDate: string };
  onFacilityChange?: (facility: {
    key: string;
    label: string;
    id: string | null;
  }) => void;
  onExamChange?: (exam: {
    key: string;
    label: string;
    id: string | null;
  }) => void;
  onVendorChange?: (vendor: {
    key: string;
    label: string;
    _id: string | null;
  }) => void;
  onSubmit?: () => void;
  onDataChange?: (data: {
    startDate: string;
    endDate: string;
    facilityName: string | null;
    vendorId?: string | null;
  }) => void; // Updated callback prop
  onReset?: () => void;
}

const DataMatchingForm = forwardRef<DataMatchingFormHandle, Props>(
  (
    {
      allFacilities = [],
      allExamGroups = [],
      facility,
      limit,
      currentPage,
      matchPercent,
      examGroupFromProps,
      onFacilityChange,
      onVendorChange,
      onSubmit,
      period,
      onDataChange,
      onReset,
    },
    ref
  ) => {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const [selectedFacility, setSelectedFacility] = useState({
      key: "default-facility",
      label: "All Facilities",
      id: null,
    });
    const [selectedExam, setSelectedExam] = useState({
      key: "default-exam",
      label: "Select the Exam Code",
      id: null,
    });
    const [selectedVendor, setSelectedVendor] = useState({
      key: "default-vendor",
      label: "All Vendors",
      _id: null,
    });

    const {
      getDummyPatients,
      fetchReconciliationData,
      fetchAllBusinessMails,
      store: { status, allBusinessMail },
    } = useGds();

    const [errors, setErrors] = useState({
      startDate: false,
      endDate: false,
      dateRange: false,
    });

    const [dateRangeError, setDateRangeError] = useState("");

    // Load business mails on component mount
    useEffect(() => {
      fetchAllBusinessMails();
    }, []);

    // Helper function to check if date range exceeds 93 days
    const isRangeExceedingLimit = (start: string, end: string) => {
      if (!start || !end) return false;
      const startDateObj = new Date(start);
      const endDateObj = new Date(end);
      const diffTime = endDateObj.getTime() - startDateObj.getTime();
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      return diffDays > 93;
    };

    // Validate date range whenever dates change
    useEffect(() => {
      if (startDate && endDate) {
        if (new Date(endDate) < new Date(startDate)) {
          setDateRangeError("End date cannot be before start date.");
          setErrors(prev => ({ ...prev, dateRange: true }));
        } else if (isRangeExceedingLimit(startDate, endDate)) {
          setDateRangeError("Date range cannot exceed 93 days.");
          setErrors(prev => ({ ...prev, dateRange: true }));
        } else {
          setDateRangeError("");
          setErrors(prev => ({ ...prev, dateRange: false }));
        }
      } else {
        setDateRangeError("");
        setErrors(prev => ({ ...prev, dateRange: false }));
      }
    }, [startDate, endDate]);

    // Create vendors list with default option
    const vendorsWithDefault = [
      {
        key: "all-vendors",
        label: "All Vendors",
        _id: null,
      },
      ...(allBusinessMail || []).map((email: any) => ({
        key: email._id,
        label: email.email,
        _id: email._id,
      })),
    ];

    useEffect(() => {
      // Only call onDataChange if it's defined and the values actually changed
      if (typeof onDataChange === "function") {
        onDataChange({
          startDate,
          endDate,
          facilityName:
            selectedFacility.label === "All Facilities"
              ? null
              : selectedFacility.label,
          vendorId:
            selectedVendor.label === "All Vendors"
              ? null
              : selectedVendor._id,
        });
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [startDate, endDate, selectedFacility, selectedVendor]);

    const performNewGdsCalls = () => {
      //@ts-ignore
      getDummyPatients?.(
        currentPage,
        limit,
        matchPercent,
        startDate,
        endDate,
        selectedFacility.label === "All Facilities"
          ? null
          : selectedFacility.label,
        undefined, // verifiedLess100
        undefined, // verified
        selectedVendor.label === "All Vendors"
          ? null
          : selectedVendor._id
      );
      fetchReconciliationData?.(
        startDate,
        endDate,
        selectedFacility.label === "All Facilities"
          ? null
          : selectedFacility.label,
        selectedVendor.label === "All Vendors"
          ? null
          : selectedVendor._id
      );
    };

    useEffect(() => {
      // Facility selection
      if (facility) {
        if (allFacilities.length > 0) {
          const match = allFacilities.find((f) => f.label === facility);
          if (match) {
            setSelectedFacility({
              key: match.id,
              label: match.label,
              id: match.id,
            });
          } else {
            // Facility not found in dropdown, still select from prop
            setSelectedFacility({
              key: facility,
              label: facility,
              id: facility,
            });
          }
        } else {
          // allFacilities not loaded yet, fallback to prop
          setSelectedFacility({
            key: facility,
            label: facility,
            id: facility,
          });
        }
      }

      // Exam group selection
      if (examGroupFromProps) {
        if (allExamGroups.length > 0) {
          const match = allExamGroups.find(
            (e) => e.label === examGroupFromProps
          );
          if (match) {
            setSelectedExam({
              key: match.id,
              label: match.label,
              id: match.id,
            });
          } else {
            setSelectedExam({
              key: examGroupFromProps,
              label: examGroupFromProps,
              id: examGroupFromProps,
            });
          }
        } else {
          setSelectedExam({
            key: examGroupFromProps,
            label: examGroupFromProps,
            id: examGroupFromProps,
          });
        }
      }

      // Period selection (unchanged)
      if (period) {
        let s: string | undefined, e: string | undefined;
        if (typeof period === "string" && /^\d{4}-\d{2}$/.test(period)) {
          const [y, m] = period.split("-").map(Number);
          const last = new Date(y, m, 0).getDate();
          s = `${y}-${String(m).padStart(2, "0")}-01`;
          e = `${y}-${String(m).padStart(2, "0")}-${String(last).padStart(
            2,
            "0"
          )}`;
        } else if (typeof period === "object" && "startDate" in period) {
          s = period.startDate;
          e = period.endDate;
        }
        if (s && e) {
          setStartDate(s);
          setEndDate(e);
        }
      }
    }, [allFacilities, allExamGroups, facility, examGroupFromProps, period]);

    const handleNewSubmit = (evt: React.FormEvent) => {
      evt.preventDefault();
      const newErrs = {
        startDate: !startDate,
        endDate: !endDate,
        dateRange: errors.dateRange,
      };
      setErrors(newErrs);
      if (Object.values(newErrs).some(Boolean)) return;
      performNewGdsCalls();
      onSubmit?.();
    };
    const clearError = (field: keyof typeof errors) => {
      if (errors[field]) setErrors((e) => ({ ...e, [field]: false }));
      if (field === 'startDate' || field === 'endDate') {
        setDateRangeError("");
      }
    };

    const isDisabled = allFacilities.length === 0 || allExamGroups.length === 0 || errors.dateRange;
    const handleReset = () => {
      setStartDate("");
      setEndDate("");
      const resetFacility = {
        key: "all-facilities",
        label: "All Facilities",
        id: null,
      };
      const resetVendor = {
        key: "all-vendors",
        label: "All Vendors",
        _id: null,
      };
      setSelectedFacility(resetFacility);
      setSelectedVendor(resetVendor);
      clearError("startDate");
      clearError("endDate");
      clearError("dateRange");
      setDateRangeError("");

      if (onReset) {
        onReset();
      }

      if (onDataChange) {
        onDataChange({
          startDate: "",
          endDate: "",
          facilityName: null,
          vendorId: null,
        });
      }
    };
    return (
      <form
        onSubmit={handleNewSubmit}
        className={`mt-4 ${Styles.dataMatchingForm}`}
      >
        <div className="row align-items-center">
          <div className="row">
            {/* Start Date */}
            <div className="col-xl-3 col-lg-6 mt-2">
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  clearError("startDate");
                  clearError("endDate");
                }}
                className={errors.startDate ? "error-border" : ""}
              />
              {errors.startDate && (
                <span className={Styles.errorText}>
                  Please select a start date
                </span>
              )}
            </div>
            {/* End Date */}
            <div className="col-xl-3 col-lg-6 mt-2">
              <input
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  clearError("endDate");
                }}
                className={errors.endDate ? "error-border" : ""}
              />
              {errors.endDate && (
                <span className={Styles.errorText}>
                  Please select an end date
                </span>
              )}
            </div>
            {/* Facility Select */}
            <div className="col-xl-3 col-lg-6 mt-2">
              {/* <CustomSelect
                select_list={[
                  {
                    key: "all-facilities",
                    label: "All Facilities",
                    _id: null,
                  },
                  ...allFacilities.map((f) => ({
                    key: f.id,
                    label: f.label,
                    _id: f.id,
                  })),
                ]}
                selectedItem={selectedFacility}
                setSelectedItem={(val) => {
                  setSelectedFacility(val);
                  onFacilityChange?.(val);
                }}
                customClass="matchingSelect"
                disabled={allFacilities.length === 0}
              /> */}
              <SearchableSelect
                select_list={[
                  {
                    key: "all-facilities",
                    label: "All Facilities",
                    _id: null,
                  },
                  ...allFacilities.map((f) => ({
                    key: f.id,
                    label: f.label,
                    _id: f.id,
                  })),
                ]}
                selectedItem={selectedFacility}
                setSelectedItem={(val) => {
                  setSelectedFacility(val);
                  onFacilityChange?.(val);
                }}
                customClass="matchingSelect"
                disabled={allFacilities.length === 0} />
            </div>
            {/* Vendor Select */}
            <div className="col-xl-3 col-lg-6 mt-2">
              {/* <CustomSelect
                select_list={vendorsWithDefault}
                selectedItem={selectedVendor}
                setSelectedItem={(val) => {
                  setSelectedVendor(val);
                  onVendorChange?.(val);
                }}
                customClass="matchingSelect"
                isSearchable={true}
                disabled={!allBusinessMail || allBusinessMail.length === 0}
              /> */}
              <SearchableSelect
               select_list={vendorsWithDefault}
                selectedItem={selectedVendor}
                setSelectedItem={(val) => {
                  setSelectedVendor(val);
                  onVendorChange?.(val);
                }}
                customClass="matchingSelect"
                isSearchable={true}
                disabled={!allBusinessMail || allBusinessMail.length === 0}
              />
            </div>
          </div>
          {/* Date Range Error Display */}
          {dateRangeError && (
            <div className="row">
              <div className="col-12">
                <span className={Styles.errorText} style={{ color: 'red' }}>
                  {dateRangeError}
                </span>
              </div>
            </div>
          )}
          <div className="row">
            <div className="col-xl-3 col-lg-6 mt-2 d-flex ">
              <Button
                label="Submit"
                variant="rounded"
                type="submit"
                disabled={isDisabled || status === "pending"}
                iconLocation="right"
                isLoading={status === "pending"}
                customClasses="smallBtn"
              />
              <Button
                label="Reset"
                variant="secondary"
                type="button"
                onClick={handleReset}
                className="ml-2"
                customClasses="smallBtn"
              />
            </div>
          </div>
        </div>
      </form>
    );
  }
);

export default DataMatchingForm;
