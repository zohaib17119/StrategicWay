//@ts-nocheck
import React, { lazy, useState } from "react";
import { useSelector } from "react-redux";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;
import Profile from "../Profile";
import Resume from "../Resume";
import InterviewQuestion from "../InterviewQuestion";
import "./applicantDetailRightTab.css";

const ApplicantDetailRightTab = () => {
  const { scheduleInterviewDetail } = useSelector(
    (state: any) => state.recruitment
  );
  const interviewInfo = scheduleInterviewDetail
    ? scheduleInterviewDetail
    : null;
  const [selectedTab, setSelectedTab] = useState(1);
  const handleSelection = (e, selection) => {
    e?.preventDefault();
    setSelectedTab(selection);
  };
  return (
    <div className="inner_interview">
      <div className="profile_tabs">
        <ul>
          <li
            className={`cursor-pointer ${selectedTab == 1 && "active"}`}
            onClick={(e) => handleSelection(e, 1)}
          >
            Profile
          </li>
          <li
            className={`cursor-pointer ${selectedTab == 2 && "active"}`}
            onClick={(e) => handleSelection(e, 2)}
          >
            Resume
          </li>
          <li
            className={`cursor-pointer ${selectedTab == 3 && "active"}`}
            onClick={(e) => handleSelection(e, 3)}
          >
            Interview Questions
          </li>
        </ul>
      </div>
        {interviewInfo?.data?.invitedCandidates?.map((candidateInfo, index) => {
          return (
            <div className="profile_header" key={index + 1}>
              <div className="profile_user_image">
                <RenderAvatar
                  varaint="round"
                  size="small"
                  name={candidateInfo?.applicantName}
                  backgroundColor={index % 2 == 0 ? "primary" : "secondary"}
                />
              </div>
              <div className="profile_user">
                <h3>{candidateInfo?.applicantName}</h3>
                <span>{candidateInfo?.email}</span>
              </div>
            </div>
          );
        })}
      <div className="profile_containt">
        {selectedTab == 1 ? (
          <Profile
            candidateInfo={interviewInfo?.data?.invitedCandidates}
            jobInfo={interviewInfo?.data?.jobId}
          />
        ) : selectedTab == 2 ? (
          <Resume candidateInfo={interviewInfo?.data?.invitedCandidates} />
        ) : selectedTab == 3 ? (
          <InterviewQuestion interviewQuestions={interviewInfo?.data?.jobId} />
        ) : null}
      </div>
    </div>
  );
};

export default ApplicantDetailRightTab;
