import React, { useState, useRef } from "react";
import styles from "./likesTooltip.module.scss";

interface LikeUser {
  firstName: string;
  lastName: string;
  profilePicUrl: string;
  userId: string;
}

interface LikesTooltipProps {
  likes: LikeUser[];
  children: React.ReactNode;
}

const LikesTooltip: React.FC<LikesTooltipProps> = ({ likes, children }) => {
  const [show, setShow] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);

  if (likes.length === 0) return <>{children}</>;

  return (
    <div
      className={styles.commentTabTooltipWrapper}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <div ref={tooltipRef} className={styles.commentTabTooltipContainer}>
          <div className={styles.commentTabTooltipContent}>
            {/* <div className={styles.commentTabTooltipHeader}>
              Liked by {likes.length} {likes.length === 1 ? "person" : "people"}
            </div> */}
            <div className={styles.commentTabTooltipList}>
              {likes.map((user, index) => (
                <div key={user.userId || index} className={styles.commentTabTooltipItem}>
                  <div className={styles.commentTabTooltipAvatar}>
                    {user.profilePicUrl ? (
                      <img
                        src={user.profilePicUrl}
                        alt={`${user.firstName} ${user.lastName}`}
                      />
                    ) : (
                      <span className={styles.commentTabTooltipAvatarLetter}>
                        {user.firstName?.charAt(0)?.toUpperCase()}
                        {user.lastName?.charAt(0)?.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className={styles.commentTabTooltipName}>
                    <span className="capitialize_first_letter">
                      {user.firstName}
                    </span>{" "}
                    <span className="capitialize_first_letter">
                      {user.lastName}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.commentTabTooltipArrow} />
        </div>
      )}
    </div>
  );
};

export default LikesTooltip;