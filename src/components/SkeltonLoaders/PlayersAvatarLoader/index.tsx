import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "./styles.module.scss"; // Importing necessary styles

const PlayersAvatarLoader = () => {
  return (
    <>
      <h3>
        <Skeleton width={180} height={35}  className="mb-1"/>
      </h3>
       <div className={styles.playersSkeletonContainer} style={{padding: '20px 15px 0px 15px'}}>
        {/* Wizards Players */}
        <div className={styles.teamSkeleton}>
          {[...Array(1)].map((_, i) => (
            <div className={styles.playerSkeleton} key={i}>
              <Skeleton circle={true} height={80} width={80} className="mb-2"/>
              <Skeleton height={25} width={100} />
            </div>
          ))}
        </div>

        {/* Hawks Players */}
        <div className={styles.teamSkeleton}>
          {[...Array(1)].map((_, i) => (
            <div className={styles.playerSkeleton} key={i}>
              <Skeleton circle={true} height={80} width={80} className="mb-2" />
              <Skeleton height={25} width={100} />
            </div>
          ))}
        </div>
      </div>
      <h2>
        <Skeleton width={310} height={2}  className="mb-3"/>
      </h2>
      <h3>
        <Skeleton width={200} height={35}  className="mb-3"/>
      </h3>
      <div className={styles.playersSkeletonContainer} style={{padding: '10px'}}>
        {/* Wizards Players */}
        <div className={styles.teamSkeleton}>
          <h3>
            <Skeleton width={150} />
          </h3>
          {[...Array(3)].map((_, i) => (
            <div className={styles.playerSkeleton} key={i}>
              <Skeleton circle={true} height={80} width={80} />
              <Skeleton height={20} width={60} />
            </div>
          ))}
        </div>

        {/* Hawks Players */}
        <div className={styles.teamSkeleton}>
          <h3>
            <Skeleton width={150} />
          </h3>
          {[...Array(3)].map((_, i) => (
            <div className={styles.playerSkeleton} key={i}>
              <Skeleton circle={true} height={80} width={80} />
              <Skeleton height={20} width={60} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default PlayersAvatarLoader;
