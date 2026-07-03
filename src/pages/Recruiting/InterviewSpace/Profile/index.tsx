import React from "react";
import moment from "moment";
import "./Profile.css";

const index = ({ candidateInfo,jobInfo }) => {
  return (
    <div className="Profile_main my-3">
      {candidateInfo?.length > 0
        ? candidateInfo?.map((info, index) => {
            return (
              <React.Fragment key={index + 1}>
                <div className="profile_inner">
                  <div className="profile_lable">
                    <span>Job</span>
                  </div>
                  <div className="profile_description">
                    <span>{jobInfo?.jobTitle}</span>
                  </div>
                </div>
                <div className="profile_inner">
                  <div className="profile_lable">
                    <span>Date Applied</span>
                  </div>
                  <div className="profile_description">
                    <span>{moment(info?.createdAt).format("MM-DD-YYYY")}</span>
                  </div>
                </div>
                <div className="profile_inner">
                  <div className="profile_lable">
                    <span>Application Source</span>
                  </div>
                  <div className="profile_description">
                    <span>{info?.applicationSource}</span>
                  </div>
                </div>
                <div className="profile_inner">
                  <div className="profile_lable">
                    <span>Email</span>
                  </div>
                  <div className="profile_description">
                    <span>{info?.email}</span>
                  </div>
                </div>
                <div className="profile_inner">
                  <div className="profile_lable">
                    <span>Location</span>
                  </div>
                  <div className="profile_description">
                    <span>{info?.location?.formattedAddress}</span>
                  </div>
                </div>
                <div className="profile_inner">
                  <div className="profile_lable">
                    <span>Phone-Number</span>
                  </div>
                  <div className="profile_description">
                    <span>{info?.phoneNumber}</span>
                  </div>
                </div>
              </React.Fragment>
            );
          })
        : null}
    </div>
  );
};

export default index;
