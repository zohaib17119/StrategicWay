import React, { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import Button from "src/components/common/Button";
import { useGds } from "src/hooks/form/useGds";
import { format, differenceInCalendarDays } from "date-fns";
import SearchableSelect from "src/pages/Admin/AdminHome/Components/SearchableSelect";

interface Props {
  page: number;
  limit: number;
  onSubmit?: (formatted: string) => void;
  onExamClassChange?: (examClass: string | null) => void;
  onDateRangeChange?: (startDate: string, endDate: string) => void;
  onEmailChange?: (email: string | null) => void;
  onVendorChange?: (vendorId: string | null) => void;
}

const SummeryMatchingForm: React.FC<Props> = ({
  page,
  limit,
  onSubmit,
  onExamClassChange,
  onDateRangeChange,
  onEmailChange,
  onVendorChange,
}) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [errors, setErrors] = useState({
    startDate: false,
    endDate: false,
    dateRange: "",
    maxDays: "",
  });
  const [selectedExam, setSelectedExam] = useState<{
    key: string;
    label: string;
    _id: string | null;
  }>({
    key: "default-exam",
    label: "All Exam Codes",
    _id: null,
  });

  const [selectedEmail, setSelectedEmail] = useState<{
    key: string;
    label: string;
    _id: string | null;
  }>({
    key: "default-email",
    label: "All Email Addresses",
    _id: null,
  });

  const {
    store: { allExamGroups, SummeryStatus, allBusinessMail },
    fetchAllExamGroups,
    fetchAllBusinessMails,
    getNewSummaryReport,
  } = useGds();

  useEffect(() => {
    fetchAllExamGroups();
    fetchAllBusinessMails();
  }, []);

  // Debug logging
  console.log("allBusinessMail:", allBusinessMail);
  console.log("allExamGroups:", allExamGroups);

  const examGroupsWithDefault = [
    { key: "default-exam", label: "All Exam Codes", _id: null },
    ...(Array.isArray(allExamGroups) ? allExamGroups : []),
  ];
  const emailsWithDefault = [
    { key: "default-email", label: "All Email Addresses", _id: null },
    ...(Array.isArray(allBusinessMail) ? allBusinessMail.map(mail => ({
      key: mail._id,
      label: mail.email,
      _id: mail._id
    })) : []),
  ];

  const handleSubmit = (evt: React.FormEvent) => {
    evt.preventDefault();
    const newErrs = {
      startDate: !startDate,
      endDate: !endDate,
      dateRange: "",
      maxDays: "",
    };

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (end < start) {
        newErrs.dateRange = "End date cannot be before start date";
      }

      const daysDiff = differenceInCalendarDays(end, start);
      if (daysDiff > 93) {
        newErrs.maxDays = "Date range cannot exceed 93 days";
      }
    }

    setErrors(newErrs);
    if (
      newErrs.startDate ||
      newErrs.endDate ||
      newErrs.dateRange ||
      newErrs.maxDays
    )
      return;

    const endDateForSubmission = new Date(endDate);
    endDateForSubmission.setDate(endDateForSubmission.getDate() + 1);
    const endDatePlusOne = endDateForSubmission.toISOString().split("T")[0];

    const examLabel =
      selectedExam.label === "All Exam Codes" ? "all" : selectedExam.label;

    const vendorId =
      selectedEmail.label === "All Email Addresses" ? null : selectedEmail._id;

    if (onDateRangeChange) {
      onDateRangeChange(startDate, endDate);
    }

    if (onSubmit) {
      let formatted: string;
      const isISODate =
        /^\d{4}-\d{2}-\d{2}$/.test(startDate) &&
        /^\d{4}-\d{2}-\d{2}$/.test(endDate);
      if (isISODate) {
        console.log(
          new Date(startDate)?.getMonth(),
          new Date(endDate)?.getMonth(),
          "Months"
        );
        formatted = `${startDate?.replaceAll("-", "/")} – ${endDate?.replaceAll(
          "-",
          "/"
        )}`;
      } else {
        formatted = `${format(new Date(startDate), "MMMM d")} – ${format(
          new Date(new Date(endDate).setDate(new Date(endDate).getDate())),
          "MMMM d, yyyy"
        )}`;
      }
      onSubmit(formatted);
    }

    if (onVendorChange) {
      onVendorChange(vendorId);
    }

    getNewSummaryReport(startDate, endDatePlusOne, examLabel, vendorId);
  };

  return (
    <form onSubmit={handleSubmit} className={`mt-4 ${Styles.dataMatchingForm}`}>
      <div className={``}>
        <div className={`${Styles.mainDiv} align-items-center`}>
          <div className={`${Styles.leftDiv}`}>
            <div className={Styles.formField}>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={errors.startDate ? Styles.errorBorder : ""}
              />
              {errors.startDate && (
                <span className={Styles.errorText}>
                  Please select a start date
                </span>
              )}
            </div>

            <div className={Styles.formField}>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={
                  errors.endDate || errors.dateRange || errors.maxDays
                    ? Styles.errorBorder
                    : ""
                }
              />
              {errors.endDate && (
                <span className={Styles.errorText}>
                  Please select an end date
                </span>
              )}
              {errors.dateRange && (
                <span className={Styles.errorText}>{errors.dateRange}</span>
              )}
              {errors.maxDays && (
                <span className={Styles.errorText}>{errors.maxDays}</span>
              )}
            </div>

            <div className={Styles.formField}>
              <SearchableSelect
                select_list={examGroupsWithDefault}
                selectedItem={selectedExam}
                setSelectedItem={(val) => {
                  setSelectedExam(val);
                  if (onExamClassChange) {
                    onExamClassChange(
                      val.label === "All Exam Codes" ? "all" : val.label
                    );
                  }
                }}
                customClass="matchingSelect"
              />
            </div>
            <div className={Styles.formField}>
              <SearchableSelect
                select_list={emailsWithDefault}
                selectedItem={selectedEmail}
                setSelectedItem={(val) => {
                  setSelectedEmail(val);
                  if (onEmailChange) {
                    onEmailChange(
                      val.label === "All Email Addresses" ? "all" : val.label
                    );
                  }
                  if (onVendorChange) {
                    onVendorChange(
                      val.label === "All Email Addresses" ? null : val._id
                    );
                  }
                }}
                customClass="matchingSelect"
              />
            </div>
          </div>
          <div className={`${Styles.rightDiv}`}>
            <Button
              label="Submit"
              variant="rounded"
              type="submit"
              disable={SummeryStatus === "pending"}
            />
          </div>
        </div>
      </div>
    </form>
  );
};
export default SummeryMatchingForm;
