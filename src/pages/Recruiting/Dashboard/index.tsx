import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Row, Col, Table } from "react-bootstrap";
import { PieChart, Pie, Label } from "recharts";
import { ResponsiveContainer, Cell } from "recharts";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  getCountForJobApplicationFetchAction,
  saveJobScreenData,
} from "src/store/apps/recruitment";
import { AppDispatch } from "src/store";
import {
  openJobsAction,
  userAllScheduleInterviews,
} from "src/store/apps/recruitment";
import "./Dashboard.css";
import { useAuth } from "src/hooks/useAuth";

const DashBoard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { permission } = useAuth();
  const { countForJobApplicationStatus, openJobs, scheduleInterviews } =
    useSelector((state: any) => state.recruitment);
  const [showApplicationStatusGraph, setShowApplicationStatusGraph] =
    useState(false);
  const [showApplicationSourcesGraph, setShowApplicationSourcesGraph] =
    useState(false);
  const [applicationStatus, setApplication] = useState([]);
  const [applicationSources, setApplicationSources] = useState([]);
  const colors = ["#F5A41d", "#2394AE", "#bf161f", "#000000"];

  const navigateToJobDetail = (e, jobDetail) => {
    e?.preventDefault();
    navigate(`/recruiting/job-detail/${jobDetail?._id}`);
  };
  const navigateToInterviewDetail = (e, interviewInfo) => {
    e?.preventDefault();
    navigate(`/recruiting/interview-detail/${interviewInfo?._id}`);
  };
  useEffect(() => {
    const currentDate = new Date();
    const currentDateTimeStamp = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1
    )?.getTime();
    const endDateTimeStamp = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      0
    )?.getTime();
    dispatch(saveJobScreenData(null));
    dispatch(getCountForJobApplicationFetchAction(dispatch));
    dispatch(openJobsAction(1));
    dispatch(
      userAllScheduleInterviews({
        startDate: currentDateTimeStamp,
        endDate: endDateTimeStamp,
      })
    );
  }, []);
  useEffect(() => {
    let applicationStatusValues = [];
    let applicationSourcesValues = [];
    for (const countForJob in countForJobApplicationStatus) {
      if (countForJob == "zipRecruiterJobs") {
        applicationSourcesValues.push({
          value: countForJobApplicationStatus[countForJob],
        });
      } else if (countForJob == "linkedInJobs") {
        applicationSourcesValues.push({
          value: countForJobApplicationStatus[countForJob],
        });
      } else if (countForJob == "instagramJobs") {
        applicationSourcesValues.push({
          value: countForJobApplicationStatus[countForJob],
        });
      } else if (countForJob == "allApplicants") {
        applicationSourcesValues.push({
          value: countForJobApplicationStatus[countForJob],
        });
      } else if (countForJob == "allJobs") {
        applicationStatusValues.push({
          value: countForJobApplicationStatus[countForJob],
        });
      } else if (countForJob == "applied") {
        applicationStatusValues.push({
          value: countForJobApplicationStatus[countForJob],
        });
      } else if (countForJob == "interviewed") {
        applicationStatusValues.push({
          value: countForJobApplicationStatus[countForJob],
        });
      } else if (countForJob == "hiredApplicants") {
        applicationStatusValues.push({
          value: countForJobApplicationStatus[countForJob],
        });
      } else if (countForJob == "rejectedApplicants") {
        applicationStatusValues.push({
          value: countForJobApplicationStatus[countForJob],
        });
      } else null;
    }
    setApplication(applicationStatusValues);
    setApplicationSources(applicationSourcesValues);
  }, [countForJobApplicationStatus]);
  useEffect(() => {
    if (applicationStatus?.length > 0) {
      const checkApplicationStatus = applicationStatus?.every(
        (appStatus) => appStatus?.value === 0
      );
      setShowApplicationStatusGraph(checkApplicationStatus);
    }
    if (applicationSources?.length > 0) {
      const checkApplicationSources = applicationSources?.every(
        (appStatus) => appStatus?.value === 0
      );
      setShowApplicationSourcesGraph(checkApplicationSources);
    }
  }, [applicationStatus, applicationSources]);

  return permission["recruitmentAdmin"] ? (
    <div className="dashboard_main">
      <div className="recruiting_dashboard_tabs">
        <div className="inner_dashboard_tabs">
          <div className="dashboard_tabs">
            <div className="dashboard_tabs_name">
              <h2>Open Jobs</h2>
            </div>
            <div className="dashboard_tabs_count">
              <h1>{countForJobApplicationStatus?.openJobs}</h1>
            </div>
          </div>
          <div className="dashboard_tabs">
            <div className="dashboard_tabs_name">
              <h2>Closed Jobs</h2>
            </div>
            <div className="dashboard_tabs_count">
              <h1>{countForJobApplicationStatus?.closedJobs}</h1>
            </div>
          </div>
          <div className="dashboard_tabs">
            <div className="dashboard_tabs_name">
              <h2>All Jobs</h2>
            </div>
            <div className="dashboard_tabs_count">
              <h1>{countForJobApplicationStatus?.allJobs}</h1>
            </div>
          </div>
          <div className="dashboard_tabs">
            <div className="dashboard_tabs_name">
              <h2>Current Applications</h2>
            </div>
            <div className="dashboard_tabs_count">
              <h1>{countForJobApplicationStatus?.allApplicants}</h1>
            </div>
          </div>
          <div className="dashboard_tabs">
            <div className="dashboard_tabs_name">
              <h2>New Hires</h2>
            </div>
            <div className="dashboard_tabs_count">
              <h1>{countForJobApplicationStatus?.hiredApplicants}</h1>
            </div>
          </div>
          <div className="dashboard_tabs">
            <div className="dashboard_tabs_name">
              <h2>Rejected</h2>
            </div>
            <div className="dashboard_tabs_count">
              <h1>{countForJobApplicationStatus?.rejectedApplicants}</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="recruiting_dashboard_charts">
        <div className="recruiting_inner_charts">
          <div className="chat_header">
            <h2>Application Sources</h2>
          </div>

          <div className="chat_section">
            <ResponsiveContainer className="resp_cont">
              <PieChart className="pie">
                {!showApplicationSourcesGraph ? (
                  <Pie
                    data={applicationSources}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    fill="#8884d8"
                    dataKey="value"
                    className="pie"
                  >
                    {applicationStatus?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index]} />
                    ))}
                  </Pie>
                ) : (
                  <Pie
                    data={[{ name: "No Data", value: 1 }]}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    dataKey="value"
                    fill="#eeeeee"
                  >
                    <Label
                      value="No Data"
                      position="center"
                      style={{ fontSize: "10px" }}
                    />
                  </Pie>
                )}
                {/* )} */}
              </PieChart>
            </ResponsiveContainer>

            <div className="chart_list">
              <ul>
                <li>
                  <div className="chart_color1"></div>
                  <div className="Chart_name">
                    <span>ZipRecruiter</span>
                  </div>
                </li>
                <li>
                  <div className="chart_color2"></div>
                  <div className="Chart_name">
                    <span>Linkedln</span>
                  </div>
                </li>
                <li>
                  <div className="chart_color3"></div>
                  <div className="Chart_name">
                    <span>Instagram</span>
                  </div>
                </li>
                <li>
                  <div className="chart_color4"></div>
                  <div className="Chart_name">
                    <span>Other</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="recruiting_inner_charts">
          <div className="chat_header">
            <h2>Application Status</h2>
          </div>

          <div className="chat_section">
            <ResponsiveContainer className="resp_cont">
              <PieChart className="pie">
                {!showApplicationStatusGraph ? (
                  <Pie
                    data={applicationStatus}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    fill="#8884d8"
                    dataKey="value"
                    className="pie"
                  >
                    {applicationStatus?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index]} />
                    ))}
                  </Pie>
                ) : (
                  <Pie
                    data={[{ name: "No Data", value: 1 }]}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    dataKey="value"
                    fill="#eeeeee"
                  >
                    <Label
                      value="No Data"
                      position="center"
                      style={{ fontSize: "10px" }}
                    />
                  </Pie>
                )}
              </PieChart>
            </ResponsiveContainer>

            <div className="chart_list">
              <ul>
                <li>
                  <div className="chart_color1"></div>
                  <div className="Chart_name">
                    <span>Applied</span>
                  </div>
                </li>
                <li>
                  <div className="chart_color2"></div>
                  <div className="Chart_name">
                    <span>Interviewed</span>
                  </div>
                </li>
                <li>
                  <div className="chart_color3"></div>
                  <div className="Chart_name">
                    <span>Hired</span>
                  </div>
                </li>
                <li>
                  <div className="chart_color4"></div>
                  <div className="Chart_name">
                    <span>Rejected</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="recruiting_dashboard_tables mb-5">
        <Row className="w-100 mt-4">
          <Col md={12}>
            <Row>
              <Col md={12} xl={6}>
                <Row>
                  <Col md={12} className="dashboard_open_jobs">
                    <h2>Open Jobs</h2>
                    <Table className="open_jobs_tables">
                      {openJobs?.jobs?.length > 0 ? (
                        openJobs?.jobs?.slice(0, 3)?.map((jobInfo, index) => {
                          return (
                            <tr key={index + 1}>
                              <td className="jobTitle">{jobInfo?.jobTitle}</td>
                              <td className="candidateEntities">
                                {" "}
                                {moment(jobInfo?.startDate)?.format(
                                  "MM-DD-YYYY"
                                )}
                              </td>
                              <td className="candidateEntities">
                                {jobInfo?.applicantCount} applicants
                              </td>
                              <td
                                className="viewOfCandidates cursor-pointer"
                                onClick={(e) => navigateToJobDetail(e, jobInfo)}
                              >
                                View
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td className="noDataFoundDashboard">
                            No data found
                          </td>
                        </tr>
                      )}
                    </Table>
                  </Col>
                </Row>
              </Col>
              <Col md={12} xl={6}>
                <Row>
                  <Col md={12} className="dashboard_open_jobs">
                    <h2>Todays' Interviews</h2>
                    <Table className="open_jobs_tables">
                      {scheduleInterviews?.length > 0 ? (
                        scheduleInterviews
                          ?.slice(0, 3)
                          ?.map((interviewInfo, index) => {
                            return (
                              <React.Fragment key={index + 1}>
                                <tr>
                                  <td className="jobTitle">
                                    {
                                      interviewInfo?.data?.invitedCandidates[0]
                                        ?.applicantName
                                    }
                                  </td>
                                  <td className="candidateEntities">
                                    {moment(interviewInfo?.fromTime).format(
                                      "hh:mm a"
                                    )}
                                  </td>
                                  <td
                                    className="viewOfCandidates cursor-pointer"
                                    onClick={(e) =>
                                      navigateToInterviewDetail(
                                        e,
                                        interviewInfo
                                      )
                                    }
                                  >
                                    View
                                  </td>
                                </tr>
                              </React.Fragment>
                            );
                          })
                      ) : (
                        <tr>
                          <td className="noDataFoundDashboard">
                            {" "}
                            No data found
                          </td>
                        </tr>
                      )}
                    </Table>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </div>
  ) : null;
};

export default DashBoard;
