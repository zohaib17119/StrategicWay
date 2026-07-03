import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Col, Row, Table, Spinner } from "react-bootstrap";
import moment from "moment";
import { toast } from "react-toastify";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import { AppDispatch } from "src/store";
import { openJobsAction, saveJobScreenData } from "src/store/apps/recruitment";
import { useAuth } from "src/hooks/useAuth";
import Loading from "src/components/Loading";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import PaginationComponent from "src/components/Pagination";
import SearchComponent from "src/components/SearchComponent";
import { AiOutlineCopy } from "react-icons/ai";
import "./Jobs.css";

const Jobs = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { permission, } = useAuth();
  const { changeStatusOfJobApplication } = useRecruitment(null);
  const store = useSelector((state: any) => state.recruitment);
  const { openJobs } = useSelector((state: any) => state.recruitment);
  const [currentPage, setCurrentPage] = useState(1);
  const pagePostsLimit = 10;

  const changeCurrentJobStatus = (jobId, status) => {
    let payload = {
      jobId,
      status,
    };
    changeStatusOfJobApplication(payload, currentPage);
  };
  const navigateAddJobApplication = (e) => {
    e?.preventDefault();
    navigate("/recruiting/add-job");
  };
  useEffect(() => {
    dispatch(openJobsAction(currentPage));
    dispatch(saveJobScreenData(null));
  }, []);
  useEffect(() => {
    dispatch(openJobsAction(currentPage));
  }, [currentPage]);

  return (
    <Loading
      loaded={store.status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <Row className="w-100 px-3">
        <Col md={12}>
          {permission["recruitmentAdmin"] ? (
            <Button
              variant="filled"
              label="Add a Job +"
              color="primary"
              size="medium"
              type="button"
              onClick={navigateAddJobApplication}
              customClasses="AdjustTheWidthOfAddAJObButton"
            />
          ) : null}
          <Row>
            <Col md={4} className="my-3 d-flex SearchComponent">
              <Heading
                label="Open Jobs"
                variant="heading3"
                customClasses="graphik-reg"
              />
            </Col>
            <Col md={8} className="wc_search">
              <div className="AdjustTheWidthOfSearchJob">
                <SearchComponent
                  placeholder="Search Jobs"
                  endPoint="/recruitment/job/search"
                  searchField="jobTitle"
                  redirectUrl="/recruiting/job-detail"
                  customClasses="searchForAddAJob"
                />
              </div>
            </Col>
          </Row>

          <div className="jobs_table">
            <Table className="jobs_table-container">
              <thead>
                <tr>
                  <th>Job Title </th>
                  <th>Start Date</th>
                  <th>Job Type</th>
                  <th>Status</th>
                  <th>Applicants</th>
                  <th>Application Link</th>
                </tr>
              </thead>
              {openJobs ? (
                <tbody>
                  {openJobs?.jobs?.length > 0 ? (
                    openJobs.jobs.map((job, index) => (
                      <React.Fragment key={index + 1}>
                        <RenderJobsInfo
                          jobInfo={job}
                          changeJobStatus={changeCurrentJobStatus}
                        />
                      </React.Fragment>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center c-gray">
                        No Data Found
                      </td>
                    </tr>
                  )}
                </tbody>
              ) : (
                <td colSpan={6} className="text-center JobsFindLoader">
                  <Spinner animation="border" role="status" variant="secondary">
                    <span className="visually-hidden">Loading...</span>
                  </Spinner>
                </td>
              )}
            </Table>
          </div>
          <div className="job_pagination mb-5">
            <PaginationComponent
              currentPage={currentPage}
              limit={pagePostsLimit}
              setCurrentPage={setCurrentPage}
              total={openJobs?.total || 10}
            />
          </div>
        </Col>
      </Row>
    </Loading>
  );
};

export default Jobs;

const RenderJobsInfo = ({ jobInfo, changeJobStatus }) => {
  const navigate = useNavigate();
  const [copiedMessageVisible, setCopiedMessageVisible] = useState(false);
  const navigateToJobDetail = (e, jobDetail) => {
    e?.preventDefault();
    navigate(`/recruiting/job-detail/${jobDetail?._id}`);
  };
  const copyJobUrl = async (e, jobUrl, jobStatus) => {
    e?.preventDefault();
    if (String(jobStatus)?.toLowerCase() == "closed") return;
    try {
      await navigator.clipboard.writeText(jobUrl);
      toast.success("Application link copied to clipboard");
      setCopiedMessageVisible(true);
      setTimeout(() => {
        setCopiedMessageVisible(false);
      }, 5000);
    } catch (err) {
      toast.error("Failed to copy");
    }
  };
  const changeCurrentJobStatus = (jobId, jobStatus) => {
    if (jobStatus !== "") {
      changeJobStatus(
        jobId,
        String(jobStatus).toLowerCase() == "closed" ? "close" : jobStatus
      );
    }
  };
  return (
    <tr>
      <td
        className="job_title cursor-pointer"
        onClick={(e) => navigateToJobDetail(e, jobInfo)}
      >
        {jobInfo?.jobTitle}
      </td>
      <td className="job_other">
        {moment(jobInfo?.startDate)?.format("MM-DD-YYYY")}
      </td>
      <td className="job_other">{jobInfo?.jobType}</td>
      <td className="job_status">
        <select
          name="jobs_dropdown"
          className={
            String(jobInfo?.status)?.toLowerCase() == "close"
              ? "closed_jobs_dropdown"
              : "jobs_dropdown"
          }
          onChange={(e) => changeCurrentJobStatus(jobInfo?._id, e.target.value)}
        >
          <option value="">
            {String(jobInfo?.status)?.toLowerCase() == "close"
              ? "Closed"
              : jobInfo?.status}
          </option>
          <option
            value={
              String(jobInfo?.status)?.toLowerCase() == "close"
                ? "open"
                : "closed"
            }
          >
            {String(jobInfo?.status)?.toLowerCase() == "close"
              ? "open"
              : "closed"}
          </option>
        </select>
      </td>
      <td
        className="job_other changeColorOnHoverApplicants"
        onClick={(e) => navigateToJobDetail(e, jobInfo)}
      >
        {jobInfo?.applicantCount} applicants
      </td>
      <td
        className={
          String(jobInfo?.status)?.toLowerCase() == "close"
            ? "job_other"
            : "job_other cursor-pointer c-primary"
        }
        onClick={(e) =>
          String(jobInfo?.status)?.toLowerCase() !== "close" &&
          copyJobUrl(
            e,
            `${window.location.origin}/open/job/${jobInfo?.urlCode}`,
            jobInfo?.status
          )
        }
      >
        {`${window.location.origin?.slice(0, 10)}....`}
        <span>
          <AiOutlineCopy />
        </span>
        {copiedMessageVisible && (
          <span className="copied-message">Copied!</span>
        )}
      </td>
    </tr>
  );
};
