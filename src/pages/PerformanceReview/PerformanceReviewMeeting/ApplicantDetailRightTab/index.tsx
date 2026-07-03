//@ts-nocheck
import React, { lazy, useState } from "react";
import { useSelector } from "react-redux";
import Styles from "./Styles.module.scss";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar") );
import Profile from "../Profile";
import Resume from "../Resume";
import InterviewQuestion from "../InterviewQuestion";

const ApplicantDetailRightTab = () => {
  const { scheduleInterviewDetail } = useSelector(
    (state: any) => state.recruitment
  );

  const interviewInfo = scheduleInterviewDetail || null;
  const [selectedTab, setSelectedTab] = useState(1);

  const handleSelection = (e, selection) => {
    e?.preventDefault();
    setSelectedTab(selection);
  };

  return (
    <div className={Styles.innerInterview}>
      

      {interviewInfo?.data?.invitedCandidates?.map((candidateInfo, index) => (
        <div className={Styles.profileHeader} key={index}>
          <div className={Styles.profileUserImage}>
            <RenderAvatar
              varaint="round"
              size="small"
              name={candidateInfo?.applicantName}
              backgroundColor={index % 2 === 0 ? "primary" : "secondary"}
            />
          </div>
          <div className={Styles.profileUser}>
            <h3>{candidateInfo?.applicantName}</h3>
            <span>{candidateInfo?.email}</span>
          </div>
        </div>
      ))}

      <div className={Styles.profileTabs}>
        <ul>
          <li className={`cursor-pointer ${ selectedTab === 1 ? Styles.active : "" }`} onClick={(e) => handleSelection(e, 1)} >
            Profile
          </li>
          <li className={`cursor-pointer ${ selectedTab === 2 ? Styles.active : "" }`} onClick={(e) => handleSelection(e, 2)} >
            Score
          </li>
        </ul>
      </div>

      <div className={Styles.profileContent}>
        {selectedTab === 1 ? (
          <Profile candidateInfo={interviewInfo?.data?.invitedCandidates} jobInfo={interviewInfo?.data?.jobId} />
        ) : selectedTab === 2 ? (
          <Resume candidateInfo={interviewInfo?.data?.invitedCandidates} />
        ) : null}
      </div>
    </div>
  );
};

export default ApplicantDetailRightTab;
