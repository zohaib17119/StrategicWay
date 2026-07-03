import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Dropdown, Row, Spinner, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import PaginationComponent from "src/components/Pagination";
import { openJobFetchAction } from "src/store/apps/global";
import {
  userJobApplicants,
  allApplicantsAgainstJob,
  userJobApplicantsByStatus,
} from "src/store/apps/recruitment";
import { AppDispatch } from "src/store";
import "./Candidates.css";
import { useAuth } from "src/hooks/useAuth";
import SearchComponent from "src/components/SearchComponent";
import "./Candidates.css";
import { IoIosArrowDown } from "react-icons/io";
const Candidates = () => {
  const { permission, } = useAuth();

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { open_job } = useSelector((state: any) => state.global);
  const { jobApplicants } = useSelector((state: any) => state.recruitment);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedJob, setSelectedJob] = useState("");
  const pagePostsLimit = 10;
  const currentStatus = {
    applied: "var(--gray)",
    potentialcandidate: "var(--black)",
    interviewed: "var(--yellow)",
    hired: "var(--primary)",
    rejected: "var(--secondary)",
  };
  const currentlySelectedJob = (status) => {
    if (status !== "") {
      let jobId = status;
      dispatch(allApplicantsAgainstJob({ jobId, currentPage }));
      setSelectedJob(status);
    } else {
      setSelectedJob("");
      setCurrentPage(1);
      dispatch(userJobApplicants(currentPage));
    }
  };
  const navigateAddApplication = (e) => {
    e?.preventDefault();
    navigate("/recruiting/add-application");
  };
  const navigateCandidateDetail = (e, candidateInfo) => {
    e?.preventDefault();
    navigate(`/recruiting/applicant-detail/${candidateInfo?._id}`);
  };
  const currentlySelectedStatus = (status) => {
    if (status !== "") {
      let data = { status };
      dispatch(userJobApplicantsByStatus({ data, currentPage }));
      setSelectedStatus(status);
    } else {
      setSelectedStatus("");
      setCurrentPage(1);
      dispatch(userJobApplicants(currentPage));
    }
  };
  useEffect(() => {
    dispatch(openJobFetchAction(dispatch));
    dispatch(userJobApplicants(currentPage));
  }, []);
  useEffect(() => {
    if (selectedStatus !== "") {
      let data = { status: selectedStatus };
      dispatch(userJobApplicantsByStatus({ data, currentPage }));
    } else if (selectedJob !== "") {
      let jobId = selectedJob;
      dispatch(allApplicantsAgainstJob({ jobId, currentPage }));
    } else {
      dispatch(userJobApplicants(currentPage));
    }
  }, [currentPage]);
  const getStatusBackgroundColor = (status) => {
    return currentStatus[String(status)?.split(" ").join("").toLowerCase()];
  };
  return (
    <Row className="w-100 px-3">
      <Col md={5} lg={5} className="my-3 addJobBtn">
        {permission["recruitmentAdmin"] ? (
          <Button
            variant="filled"
            label="Add Application +"
            color="primary"
            size="medium"
            type="button"
            customClasses="addCustomHeightAndWidth"
            onClick={navigateAddApplication}
          />
        ) : null}
      </Col>
      <Col md={12}>
        <Row>
          <Col md={4} className="my-3 d-flex SearchComponent">
            <Heading
              label="Job Candidates"
              variant="heading3"
              customClasses="graphik-medium f28"
            />
          </Col>
          <Col md={8} className="wc_search">
            <div className="AdjustTheWidthOfSearchCandidates">
              <SearchComponent
                placeholder="Search Candidates"
                icon={true}
                variant="search1"
                endPoint="/recruitment/job-application/search"
                searchField="applicantName"
                redirectUrl="/recruiting/applicant-detail"
                customClasses="searchForAddAJob"
                onClose={(candidate_id) => {
                  navigateCandidateDetail(null, {_id: candidate_id});
                }}
              />
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={3} className="add_application_btn_For_Candidates">
            <Dropdown
              className="filteredropdown"
              onSelect={(jobId) => currentlySelectedJob(jobId)}
            >
              <Dropdown.Toggle id="dropdown-basic">
                <div className="w-100 d-flex justify-content-between">
                  <div>
                    {selectedJob
                      ? open_job.find((job) => job._id === selectedJob)
                          ?.jobTitle
                      : "All Jobs"}
                  </div>
                  <div>
                    <IoIosArrowDown />
                  </div>
                </div>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item eventKey="" className="alignTheDotAndOption">
                  <span className="addSpacingBetweenDotsAndTitle">
                    All Jobs
                  </span>
                </Dropdown.Item>
                {open_job.length > 0 &&
                  open_job.map((item, i) => (
                    <Dropdown.Item
                      key={i}
                      eventKey={item._id}
                      className="alignTheDotAndOption"
                    >
                      <span className="addSpacingBetweenDotsAndTitle">
                        {item?.jobTitle}
                      </span>
                    </Dropdown.Item>
                  ))}
              </Dropdown.Menu>
            </Dropdown>
          </Col>
          <Col
            md={3}
            className="add_application_btn_For_Candidates addSomePaddingLeftInSecondDropDown"
          >
            <Dropdown
              className="filteredropdown"
              onSelect={currentlySelectedStatus}
            >
              <Dropdown.Toggle id="dropdown-basic">
                <div className="w-100 d-flex justify-content-between">
                  {selectedStatus ? (
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="StatusFilterCircle"
                        style={{
                          backgroundColor:
                            getStatusBackgroundColor(selectedStatus),
                          height: "10px",
                          width: "10px",
                        }}
                      ></div>
                      {selectedStatus}
                    </div>
                  ) : (
                    <div>Status</div>
                  )}
                  <div>
                    <IoIosArrowDown />
                  </div>
                </div>
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item eventKey="">
                  <span className="addSpacingBetweenDotsAndTitle">
                    All Status
                  </span>
                </Dropdown.Item>
                {[
                  "Applied",
                  "Potential Candidate",
                  "Interviewed",
                  "Hired",
                  "Rejected",
                ].map((status) => (
                  <Dropdown.Item
                    key={status}
                    eventKey={status}
                    className="alignTheDotAndOption"
                  >
                    <div
                      className="StatusFilterCircle"
                      style={{
                        backgroundColor: getStatusBackgroundColor(status),
                        height: "10px",
                        width: "10px",
                      }}
                    ></div>{" "}
                    <span className="addSpacingBetweenDotsAndTitle">
                      {status}
                    </span>
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
          </Col>
        </Row>
        <div className="candidate_table">
          <Table>
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Job Title</th>
                <th>Date Submitted</th>
                <th>Status</th>
              </tr>
            </thead>
            {jobApplicants ? (
              <tbody>
                {jobApplicants?.applicants?.length > 0 ? (
                  jobApplicants?.applicants?.map((candidateInfo, index) => {
                    return (
                      <tr key={index + 1}>
                        <td
                          className="cursor-pointer"
                          onClick={(e) =>
                            navigateCandidateDetail(e, candidateInfo)
                          }
                        >
                          <div
                            className="StatusFilterCircle"
                            style={{
                              backgroundColor:
                                currentStatus[
                                  String(candidateInfo?.status)
                                    ?.split(" ")
                                    .join("")
                                    .toLowerCase()
                                ],
                            }}
                          >
                            {candidateInfo?.applicantName
                              ?.slice(0, 2)
                              .toUpperCase()}
                          </div>
                        </td>
                        <td
                          className="job_title cursor-pointer font-bolder"
                          onClick={(e) =>
                            navigateCandidateDetail(e, candidateInfo)
                          }
                        >
                          {candidateInfo?.applicantName}
                        </td>
                        <td className="JobsEntities">
                          {candidateInfo?.jobId?.jobTitle}
                        </td>
                        <td className="JobsEntities">
                          {moment(candidateInfo?.createdAt)?.format(
                            "MM-DD-YYYY"
                          )}
                        </td>
                        <td className="application_status">
                          <div
                            className="app_status_div"
                            style={{
                              backgroundColor:
                                currentStatus[
                                  String(candidateInfo?.status)
                                    ?.split(" ")
                                    .join("")
                                    .toLowerCase()
                                ],
                            }}
                          ></div>
                          {candidateInfo?.status}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <th colSpan={5} className="text-center c-gray">
                      No Data Found
                    </th>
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
            total={jobApplicants?.total || 10}
          />
        </div>
      </Col>
      {permission["recruitmentAdmin"] ? (
        <Col md={4}>
          {/* <div className="recommended_header"> */}
          {/* <div className="recommrnded_search">
            <Paper
              component="form"
              sx={{
                p: "2px 4px",
                display: "flex",
                alignItems: "center",
                width: "100%",
                height: "40px",
              }}
            >
              <InputBase
                sx={{ ml: 1, flex: 1 }}
                placeholder="Search current employees"
                inputProps={{ "aria-label": "Search a Campaigns" }}
              />
              <IconButton type="button" sx={{ p: "8px" }} aria-label="search">
                <SearchIcon />
              </IconButton>
              <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
            </Paper>
          </div> */}
          {/* <div className="recommended_title">
              <h4>Recommended Candidates</h4>
            </div>
            <div className="filter_sort">
              <select>
                <option value="">Filter</option>
              </select>
              <select>
                <option value="">Sort</option>
              </select>
            </div>
          </div> */}

          {/* <div className="recommended_card_container"> */}
          {/* {Devloper_data.map((e, index) => {
              return (
                <div className="recommended_card" key={index + 1}>
                  <div className="r_card_header">
                    <p>{e.fild}</p>
                  </div>
                  <div className="recommended_user">
                    <div className="devloper_image">
                      <img fetchPriority="high" decoding="async"loading="lazy" src={image} alt="" />
                    </div>
                    <div className="devloper_name">
                      <h4>{e.name}</h4>
                      <span>View Profile</span>
                    </div>
                    <div className="devloper_apply">
                      <button>Invite to Apply</button>
                    </div>
                  </div>
                </div>
              );
            })} */}
        </Col>
      ) : null}
    </Row>
  );
};

export default Candidates;
