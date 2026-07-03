import { useState, useLayoutEffect, lazy } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Table } from "react-bootstrap";
import { MdOutlineEdit } from "react-icons/md";     // Equivalent of MdOutlineEdit
import { MdOutlineDelete } from "react-icons/md";
import {  FaStar } from "react-icons/fa";
import { AppDispatch } from "src/store";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import {
  jobDetailAction,
  saveEditJobScreenData,
  saveInterviewDetailAction,
} from "src/store/apps/recruitment";
import {
  getDepartments,
  salaryFrequencyFetchAction,
  jobTypeFetchAction,
} from "src/store/apps/global";
import Heading from 'src/components/common/Heading';
import Loading from "src/components/Loading";
const ConfirmationModal = lazy(() => import("src/components/Modals/ConfirmationModal"));
import JobView from "./JobView";
import JobEdit from "./JobEdit";
import "./Jobs.css";
import moment from "moment";

const JobEmployeeDetails = () => {
  const store = useSelector((state: any) => state.recruitment);
  const dispatch = useDispatch<AppDispatch>();
  const { deleteJobApplication, editJobApplication } = useRecruitment(null);
  const params = useParams();
  const jobDetail = store && store?.jobDetail ? store?.jobDetail : null;
  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] =
    useState(false);
  const [isJobEdit, setIsJobEdit] = useState(false);
  const handleEditJob = () => {
    setIsJobEdit(!isJobEdit);
    let payload = {
      jobTitle: jobDetail?.jobTitle,
      department: jobDetail?.department,
      location: jobDetail?.location,
      startDate: new Date(jobDetail?.startDate).toISOString().split("T")[0],
      jobType: jobDetail?.jobType,
      salary: String(jobDetail?.openings),
      salaryRate: jobDetail?.salaryRate,
      openings: String(jobDetail?.openings),
      jobDescription: jobDetail?.jobDescription,
    };
    dispatch(saveEditJobScreenData(payload));
  };
  const toggleConfirmationPopup = () => {
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };
  const proceedJobInTrash = () => {
    toggleConfirmationPopup();
    deleteJobApplication(jobDetail?._id);
  };
  const saveChangesForJobEdit = (jobInfo) => {
    const payload = { ...jobInfo };
    payload["_id"] = jobDetail?._id;
    if (!payload?.jobType) {
      payload["jobType"] = jobDetail?.jobType;
    }
    editJobApplication(payload);
  };
  useLayoutEffect(() => {
    dispatch(jobDetailAction(params?.id));
    dispatch(getDepartments(dispatch));
    dispatch(salaryFrequencyFetchAction(dispatch));
    dispatch(jobTypeFetchAction(dispatch));
    dispatch(saveInterviewDetailAction(null));
  }, []);
  return (
    <Loading
      loaded={store.status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <div className="jobemployeedetailsWrapper">
        <div className="jobemployeedetails">
          {!isJobEdit && (
            <div className="alignTheJobTitleAndIcons">
              <div className="jobemployeedetails_ch">
                <h1>{jobDetail?.jobTitle}</h1>{" "}
              </div>
              <div>
                <button type="button" onClick={handleEditJob}>
                  <MdOutlineEdit className="c-primary cursor-pointer" />
                </button>
                <button type="button" onClick={toggleConfirmationPopup}>
                  <MdOutlineDelete className="c-secondary cursor-pointer" />
                </button>
              </div>
            </div>
          )}
          {isJobEdit ? (
            <JobEdit
              jobDetail={jobDetail}
              submitHandler={saveChangesForJobEdit}
            />
          ) : (
            <JobView jobDetail={jobDetail} />
          )}
          <div className="mt-4">
            {jobDetail?.applicants?.length > 0 ? (
              <>
                <Heading label="Applicants" />
                <div className="Applicant_Table">
                  <Table>
                    <tr>
                      <th></th>
                      <th>Name</th>
                      <th>Interview Date</th>
                      <th>Status</th>
                      <th>Rating</th>
                      <th>Interview Notes</th>
                    </tr>
                    {jobDetail?.applicants?.map((applicantInfo, index) => {
                      const currentApplicantSchedule =
                        jobDetail?.schedule?.length > 0
                          ? jobDetail?.schedule[index]
                          : null;
                      return (
                        <tr
                          className="cursor-pointer"
                          onClick={() => {
                            dispatch(
                              saveInterviewDetailAction({
                                data: {
                                  invitedCandidates: [applicantInfo],
                                  jobId: jobDetail,
                                },
                              })
                            );
                          }}
                        >
                          <td
                          //     `/recruiting/applicant-detail/${applicantInfo?._id}`
                          >
                            <div className="Application_div">
                              {String(applicantInfo?.applicantName)
                                ?.slice(0, 2)
                                .toUpperCase()}
                            </div>
                          </td>
                          <td
                            className="Applicants_Name"
                            //     `/recruiting/applicant-detail/${applicantInfo?._id}`
                          >
                            {applicantInfo?.applicantName}
                          </td>
                          <td className="Applicants_Entities">
                            {currentApplicantSchedule
                              ? moment(
                                  currentApplicantSchedule?.fromTime
                                ).format("D MMMM YYYY")
                              : "--"}
                          </td>
                          {/* <td className="Applicants_Entities">
                            {moment(applicantInfo?.updatedAt).format("hh:mm A")}
                          </td> */}
                          <td className="Applicants_Entities">
                            <div className="app_status_div"></div>
                            {applicantInfo?.status}
                          </td>
                          <td className="Applicants_Entities">
                            {[
                              ...Array(
                                currentApplicantSchedule !== null
                                  ? currentApplicantSchedule?.data?.rating?.rate
                                  : 5
                              ),
                            ].map((_, index) => (
                              <FaStar
                                key={index}
                                color={
                                  currentApplicantSchedule !== null
                                    ? "gold"
                                    : "gray"
                                }
                                size={24}
                                style={{ cursor: "pointer" }}
                              />
                            ))}
                          </td>
                          <td className="Applicants_Entities font-italic">
                            {
                              currentApplicantSchedule == null
                                ? "Unavailable"
                                : currentApplicantSchedule?.data?.rating?.note
                              // <Link className="f20 graphik-reg c-primary" to="/recruiting/interviewers-review">View Notes</Link>
                            }
                          </td>
                        </tr>
                      );
                    })}
                  </Table>
                </div>
              </>
            ) : null}
          </div>
          <ConfirmationModal
            show={toggleConfirmationTrashPopup}
            onHide={toggleConfirmationPopup}
            okLabel={"OK"}
            cancelLabel={"Cancel"}
            title={"Confirmation!"}
            confirmation={"Are you sure you want to delete this job?"}
            cancel={toggleConfirmationPopup}
            proceed={() => proceedJobInTrash()}
          />
        </div>
      </div>
    </Loading>
  );
};

export default JobEmployeeDetails;
