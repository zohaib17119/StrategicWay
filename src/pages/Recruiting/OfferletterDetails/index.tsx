import { useState, useLayoutEffect, lazy } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  userOfferLetterDetail,
  saveEditOfferLetterScreenData,
} from "src/store/apps/recruitment";
import { MdOutlineEdit } from "react-icons/md";     // Equivalent of MdOutlineEdit
import { MdOutlineDelete } from "react-icons/md";
import { AppDispatch } from "src/store";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import {
  salaryFrequencyFetchAction,
  jobTypeFetchAction,
} from "src/store/apps/global";
import { uploadToS3 } from "src/utils/s3";
import Loading from "src/components/Loading";
const ConfirmationModal = lazy(() => import("src/components/Modals/ConfirmationModal"));
import OfferLetterView from "./OfferLetterView";
import OfferLetterEdit from "./OfferLetterEdit";
import "./OfferletterDetails.css";

const OfferLetterDetail = () => {
  const { deleteOfferLetter, editOfferLetterApplication } =
    useRecruitment(null);
  const params = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { offerLetterDetail } = useSelector((state: any) => state.recruitment);
  const store = useSelector((state: any) => state.recruitment);
  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] =
    useState(false);
  const [loading, setLoading] = useState("idle");
  const [isOfferLetterEdit, setIsOfferLetterEdit] = useState(false);
  const handleEditOfferLetter = () => {
    setIsOfferLetterEdit(!isOfferLetterEdit);
    let payload = {
      startDate: new Date(offerLetterDetail?.startDate)
        .toISOString()
        .split("T")[0],
      offerExpires: new Date(offerLetterDetail?.offerExpires)
        .toISOString()
        .split("T")[0],
      applicantEmail: offerLetterDetail?.applicantEmail,
      salary: offerLetterDetail?.salary,
      salaryRateId: offerLetterDetail?.salaryRateId?._id,
    };
    dispatch(saveEditOfferLetterScreenData(payload));
  };
  const toggleConfirmationPopup = () => {
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };
  const proceedOfferLetterInTrash = () => {
    toggleConfirmationPopup();
    deleteOfferLetter(offerLetterDetail?._id);
  };
  const saveChangesForOfferLetterEdit = async (
    offerLetterInfo,
    updatedOfferLetter
  ) => {
    const payload = { ...offerLetterInfo };
    payload["_id"] = offerLetterDetail?._id;
    let uploadedDocuments = null;
    if (typeof updatedOfferLetter === "object" && updatedOfferLetter !== null) {
      setLoading("pending");
      uploadedDocuments = await uploadToS3(updatedOfferLetter).then(
        (res) => res.data.source
      );
    }
    setLoading("success");
    if (uploadedDocuments && typeof uploadedDocuments == "string") {
      payload["documentURL"] = uploadedDocuments;
    }
    if (payload) {
      payload["salary"] = Number(payload?.salary);
      editOfferLetterApplication(payload);
    }
  };
  useLayoutEffect(() => {
    dispatch(userOfferLetterDetail(params?.id));
    dispatch(salaryFrequencyFetchAction(dispatch));
    dispatch(jobTypeFetchAction(dispatch));
  }, []);
  return (
    <Loading
      loaded={store.status === "pending" || loading == "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <div className="offerletterContainer">
        {!isOfferLetterEdit && (
          <div className="alignTheOfferLetterTitleAndIcons">
            <div className="offerlatterCandidateDetails">
              <h1>{offerLetterDetail?.jobId?.jobTitle}</h1>{" "}
            </div>
            <div>
              <button type="button" onClick={handleEditOfferLetter}>
                <MdOutlineEdit className="c-primary cursor-pointer" />
              </button>
              <button type="button" onClick={toggleConfirmationPopup}>
                <MdOutlineDelete className="c-secondary cursor-pointer" />
              </button>
            </div>
          </div>
        )}
        {isOfferLetterEdit ? (
          <OfferLetterEdit
            offerLetterDetail={offerLetterDetail}
            submitHandler={saveChangesForOfferLetterEdit}
          />
        ) : (
          <OfferLetterView offerLetterDetail={offerLetterDetail} />
        )}
        <ConfirmationModal
          show={toggleConfirmationTrashPopup}
          onHide={toggleConfirmationPopup}
          okLabel={"OK"}
          cancelLabel={"Cancel"}
          title={"Confirmation !"}
          confirmation={"Are you sure you want to delete this offer letter?"}
          cancel={toggleConfirmationPopup}
          proceed={() => proceedOfferLetterInTrash()}
        />
      </div>
    </Loading>
  );
};

export default OfferLetterDetail;
