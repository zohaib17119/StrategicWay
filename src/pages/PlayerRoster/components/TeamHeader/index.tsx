import React from "react";
import Styles from "../rosters.module.scss";
import Button from "src/components/common/Button";
import Heading from "src/components/common/Heading";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerAvatarLoader from "src/components/SkeltonLoaders/PLayerAvatarLoader";

const TeamHeader = ({ teamName, logoUrl, year, onViewChange, onClickGridState }) => {

  return (
    <div>
      <div className={Styles.header}>
        <SkeletonLoading
          loaded={teamName === "N/A" ? false: true }
          loader={<PlayerAvatarLoader />}
        >
          <div className={Styles.left}>
            <img fetchPriority="high" decoding="async"src={logoUrl} alt={`${teamName} logo`} className={Styles.logo} />
            <div>
              <select className={Styles.select}>
                <option>{`Roster ${year}`}</option>
              </select>
              <Heading
                label={teamName}
                variant="heading4"
                className="graphik-reg f24"
              />
            </div>
          </div>
        </SkeletonLoading>
        <div>
          <Button
            label={onClickGridState ? "Show List View" : "Show Grid View"}
            variant="outlined"
            customClasses="playerDetailsSwitchBtn"
            color="primary"
            onClick={onViewChange}
          />
        </div>
      </div>
    </div>
  );
};

export default TeamHeader;
