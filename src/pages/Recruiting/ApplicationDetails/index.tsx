import { useState, useLayoutEffect, lazy } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;
const ConfirmationModal = lazy(() => import("src/components/Modals/ConfirmationModal"));
import Loading from "src/components/Loading";
import ApplicationEdit from "./ApplicationEdit";
import ApplicationView from "./ApplicationView";
import { AppDispatch } from "src/store";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import {
  applicantDetailAction,
  saveEditApplicantDetailScreenData,
} from "src/store/apps/recruitment";
import { uploadToS3 } from "src/utils/s3";
import "./ApplicationDetails.css";
import { MdOutlineEdit } from "react-icons/md";    
import { MdOutlineDelete } from "react-icons/md";

const CandidateApplicationDetail = () => {
  const params = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const {
    deleteCandidateApplication,
    editCandidateApplication,
    store: { status, applicantDetail, },
  } = useRecruitment(null);
  const candidateApplicationDetail = applicantDetail ? applicantDetail : null;
  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] =
    useState(false);
  const [
    visibleEditModeForJobApplication,
    setVisibleEditModeForJobApplication,
  ] = useState(false);
  const [loading, setLoading] = useState("idle");
  const handleEditCandidateInfo = () => {
    setVisibleEditModeForJobApplication(!visibleEditModeForJobApplication);
    let payload = {
      applicantName: candidateApplicationDetail?.applicantName,
      jobId: candidateApplicationDetail?.jobId?._id,
      email: candidateApplicationDetail?.email,
      location: candidateApplicationDetail?.location?.formattedAddress,
      phoneNumber: candidateApplicationDetail?.phoneNumber,
      coverLetter: candidateApplicationDetail?.resume,
      status: candidateApplicationDetail?.status,
    };
    dispatch(saveEditApplicantDetailScreenData(payload));
  };
  const toggleConfirmationPopup = () => {
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };
  const proceedCandidateInfoInTrash = () => {
    toggleConfirmationPopup();
    deleteCandidateApplication({
      id: candidateApplicationDetail?._id,
      jobId: candidateApplicationDetail?.jobId?._id,
    });
  };
  const editCandidateInfo = async (data, updatedResume, updatedCoverLetter) => {
    let uploadedResume = null,
      uploadedCoverLetter = null;
    if (typeof updatedResume === "object" && updatedResume !== null) {
      setLoading("pending");
      uploadedResume = await uploadToS3(updatedResume).then(
        (res) => res.data.source
      );
    }
    if (typeof updatedCoverLetter === "object" && updatedCoverLetter !== null) {
      setLoading("pending");
      uploadedCoverLetter = await uploadToS3(updatedCoverLetter).then(
        (res) => res.data.source
      );
    }
    setLoading("success");
    let payload = data !== null ? { ...data } : {};
    if (data?.location) {
      payload["location"] = data?.location;
    }
    if (uploadedResume && typeof uploadedResume == "string") {
      payload["resume"] = uploadedResume;
    }
    if (uploadedCoverLetter && typeof uploadedCoverLetter == "string") {
      payload["coverLetter"] = uploadedCoverLetter;
    }
    payload["_id"] = candidateApplicationDetail?._id;
    if (payload) {
      editCandidateApplication(payload);
    }
  };
  useLayoutEffect(() => {
    dispatch(applicantDetailAction(params?.id));
  }, []);
  return (
    <Loading
      loaded={status === "pending" || loading == "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <div className="candidateContainer">
        {visibleEditModeForJobApplication ? null : (
          <div className="candidateEntitiesDetails">
            <div className="candidateAvatar">
              <RenderAvatar
                varaint="round"
                size="large"
                name={candidateApplicationDetail?.applicantName}
                backgroundColor={"secondary"}
              />
            </div>
            <h3>{candidateApplicationDetail?.applicantName}</h3>
            <div className="mx-3">
              <button type="button" onClick={handleEditCandidateInfo}>
                <MdOutlineEdit className="c-primary cursor-pointer" />
              </button>
              <button type="button" onClick={toggleConfirmationPopup}>
                <MdOutlineDelete className="c-secondary cursor-pointer" />
              </button>
            </div>
          </div>
        )}
        {visibleEditModeForJobApplication ? (
          <ApplicationEdit
            submitHandler={editCandidateInfo}
            candidateApplicationDetail={candidateApplicationDetail}
          />
        ) : (
          <ApplicationView
            candidateApplicationDetail={candidateApplicationDetail}
          />
        )}
        <ConfirmationModal
          show={toggleConfirmationTrashPopup}
          onHide={toggleConfirmationPopup}
          okLabel={"OK"}
          cancelLabel={"Cancel"}
          title={"Confirmation!"}
          confirmation={"Are you sure you want to delete this candidate info?"}
          cancel={toggleConfirmationPopup}
          proceed={() => proceedCandidateInfoInTrash()}
        />
      </div>
    </Loading>
  );
};

export default CandidateApplicationDetail;
