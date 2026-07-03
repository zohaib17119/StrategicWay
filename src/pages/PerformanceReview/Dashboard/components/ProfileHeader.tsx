import React from 'react';
import Styles from './ProfileHeader.module.scss';

interface IProfileHeaderProps {
  userData: {
    name: string;
    role: string;
    status: string;
    image: string;
  };
}

const ProfileHeader: React.FC<IProfileHeaderProps> = ({ userData }) => {
  return (
    <div className={Styles.profileHeader}>
      <div className={Styles.profileInfo}>
        <div className={Styles.avatar}>
          <img src={userData.image} alt={userData.name} />
        </div>
        <div className={Styles.userDetails}>
          <h2 className={Styles.userName}>{userData.name}</h2>
          <p className={Styles.userRole}>{userData.role}</p>
          <span className={Styles.userStatus}>{userData.status}</span>
        </div>
      </div>
      <div className={Styles.actionButtons}>
        <button className={Styles.primaryBtn}>Plan Performance Review</button>
        <button className={Styles.secondaryBtn}>Past Performance Reviews</button>
        <button className={Styles.tertiaryBtn}>Share</button>
        <button className={Styles.dropdownBtn}>
          Print
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button className={Styles.dropdownBtn}>
          Export
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ProfileHeader;
