import React from "react";
import moment from "moment";
import Styles from "./Styles.module.scss";

const Profile = ({ candidateInfo, jobInfo }) => {
  return (
    <div className={`${Styles.profileMain} my-3`}>
      {candidateInfo?.length > 0 &&
        candidateInfo.map((info, index) => (
          <React.Fragment key={index}>
            <div className={Styles.profileInner}>
              <div className={Styles.profileLabel}>
                <span>Job</span>
              </div>
              <div className={Styles.profileDescription}>
                <span>{jobInfo?.jobTitle}</span>
              </div>
            </div>

            <div className={Styles.profileInner}>
              <div className={Styles.profileLabel}>
                <span>Date Applied</span>
              </div>
              <div className={Styles.profileDescription}>
                <span>{moment(info?.createdAt).format("MM-DD-YYYY")}</span>
              </div>
            </div>

            <div className={Styles.profileInner}>
              <div className={Styles.profileLabel}>
                <span>Application Source</span>
              </div>
              <div className={Styles.profileDescription}>
                <span>{info?.applicationSource}</span>
              </div>
            </div>

            <div className={Styles.profileInner}>
              <div className={Styles.profileLabel}>
                <span>Email</span>
              </div>
              <div className={Styles.profileDescription}>
                <span>{info?.email}</span>
              </div>
            </div>

            <div className={Styles.profileInner}>
              <div className={Styles.profileLabel}>
                <span>Location</span>
              </div>
              <div className={Styles.profileDescription}>
                <span>{info?.location?.formattedAddress}</span>
              </div>
            </div>

            <div className={Styles.profileInner}>
              <div className={Styles.profileLabel}>
                <span>Phone Number</span>
              </div>
              <div className={Styles.profileDescription}>
                <span>{info?.phoneNumber}</span>
              </div>
            </div>
          </React.Fragment>
        ))}
    </div>
  );
};

export default Profile;
