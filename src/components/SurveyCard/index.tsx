/* eslint-disable @typescript-eslint/no-explicit-any */

import { Dropdown } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { useSurveyTransmission } from "src/hooks/form/useSurveyTransmission";
import { Trimmer } from "src/utils/trimmer";
import ProgressBarQa from "../common/ProgressBarQa";
import CommonModal from "../Modals/CommonModal";
import { useState } from "react";
import DeleteModalComponent from "../common/DeleteModal/DeleteModal";

const SurveyCard = (props: any) => {
  const {
    deleteSurveyTransmission,
    archiveSurveyTransmission,
    
    store: { status },
  } = useSurveyTransmission();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDeleteWorkspace = async () => {
    setShowDeleteModal(false)
   await deleteSurveyTransmission(props.survey_Id);  
  }
  const handleDeleteModal = async () => {
    if (!props.survey_Id) return;
    setShowDeleteModal(true)
  };
  const archiveSurvey = async () => {
    if (!props.survey_Id) return;
    await archiveSurveyTransmission(props.survey_Id, props?.survery_Archive === true ? false : true);
  };

  return (
    <div className={`${Styles.surveyCard} ${props?.survery_Archive ? Styles.surveyCardArchiveBg : Styles.surveyCardBg} `}>
      <div className={Styles.surveyBox}>
        <div className={Styles.contentLeft}>
          <h3 className={Styles.catt} >Survey</h3>
          <h4 className={Styles.title}>{Trimmer(props.survey_title, 45)}</h4>
          <p className=""> {Trimmer(props.survey_description, 140)} </p>
        </div>
        <div className={Styles.contentRight}>
          <Dropdown className={Styles.dots} onClick={(e) => e.stopPropagation()}>
            <Dropdown.Toggle className={Styles.dotIcon}>
              <HiOutlineDotsHorizontal />
            </Dropdown.Toggle>
            <Dropdown.Menu className={Styles.dropdownMenu}>
              <Dropdown.Item
                disabled={status === "pending" ? true : false}
                onClick={() => archiveSurvey()}
                className={Styles.Archive}
              >
                {props?.survery_Archive ? "Unarchive Survey" : "Archive Survey"}
              </Dropdown.Item>
              <Dropdown.Item
                disabled={status === "pending" ? true : false}
                onClick={() => handleDeleteModal()}
                className={Styles.Delete}
              >
                Delete
              </Dropdown.Item>
              <Dropdown.Item
                disabled={status === "pending" ? true : false}
                onClick={() => window.open(`/admin/survey-report/${props.survey_Id}`, '_blank')}
                className={Styles.Delete}
              >
                View Report
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
          <h5 className="">{Number.isInteger(props?.survey_perc)
            ? props?.survey_perc
            : props?.survey_perc?.toFixed(2)
          }%</h5>
          <p className={Styles.status}> {props.survey_status} </p>
        </div>
      </div>

      <div className="my-1">
        <ProgressBarQa
          progress={Number(props?.survey_perc)}
          defaultColor={props?.status === "BLOCKED" ? 'danger' : ''}
        />
      </div>

      <CommonModal
        show={showDeleteModal}
        setShow={setShowDeleteModal}
        Component={
          <DeleteModalComponent
            setShow={setShowDeleteModal}
            onSubmit={handleDeleteWorkspace}
            deleteValueKey={`Survey`}
            deleteValueTitle={`${Trimmer(props.survey_title, 45)}`}
          />
        }
      />
    </div>
  );
}

export default SurveyCard;
