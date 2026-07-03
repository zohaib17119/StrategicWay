import { useState, useCallback } from "react";
import { Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "../styles.module.scss";
import Button from "src/components/common/Button";
import Switch from "src/components/common/Switch";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { GoStar, GoStarFill } from "react-icons/go";
import AddProspectsModal from "src/components/Modals/AddProspectsModal";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import { toast } from 'react-toastify';
import PlayersAndTeamAvatar from "src/components/common/PlayersAndTeamAvatar";

interface IProfileheader {
  playerHeaderInfo: any;
  recruitmentTeamNeeds?: any;
}

const Profileheader = ({ playerHeaderInfo, recruitmentTeamNeeds }: IProfileheader) => {
  const navigate = useNavigate();
  const [showSaveModal, setShowSaveModal] = useState<boolean>(false);
  const queryParams = new URLSearchParams(location.search);
  const applicant_id = queryParams.get("applicantID");

  const { addFavPlayer } = useSportsRecruitment();
  const [isFavorite, setIsFavorite] = useState<boolean>(playerHeaderInfo?.application?.isFavorite);

  const toggleFavorite = useCallback(async () => {
      setIsFavorite((prevIsFavorite) => {
        const newIsFavorite = !prevIsFavorite;
        const requestBody = { isFavorite: newIsFavorite };
        addFavPlayer(applicant_id, requestBody)
          .then(() => {
            toast.success(`Player ${newIsFavorite ? "added to" : "removed from"} favorites successfully`);
            navigate('/sports-recruiting/scouting-reports');
          })
          .catch(() => {
            toast.error("Failed to update favorite status");
            setIsFavorite(prevIsFavorite);
          });

        return newIsFavorite;
      });
  }, [applicant_id, addFavPlayer]);

  return (
    <>
      <Row className="align-items-center">
        <Col md={12} className="mb-2">
          <Button
            variant="transparent"
            label="Back to Previous"
            icon={<IoArrowBack />}
            onClick={() => navigate(-1)}
            iconLocation="before"
          />
        </Col>
        <Col md={12} className="d-flex justify-content-end mb-2">
          <div className="d-flex justify-content-around">
            <Heading
              label="Add as a Prospect &nbsp;"
              variant="heading4"
              className="f16 oneline-text"
            />
            <Switch
              isOn={showSaveModal}
              handleToggle={() => setShowSaveModal(!showSaveModal)}
              customSwitchLabelClasses={"SwitchOuterForPlayerPropect"}
              customSwitchButtonClasses={"SwitchInnerForPlayerPropect"}
              customClasses="SwitchBtnForPlayerPropect"
            />
          </div>
        </Col>
        <div className={Styles.playerProfile}>
          <div className={Styles.playerImageDisplay}>
            <div className={Styles.playerImg}>
              <PlayersAndTeamAvatar
                  image={playerHeaderInfo?.data?.meta?.headshot?.href}
                  name={playerHeaderInfo?.data?.meta?.firstName}
                  size="x-large"
                  varaint="round"
                />
            </div>
            {applicant_id !== 'undefined' ? (
              <div
                className={Styles.playerRatingStar}
                onClick={toggleFavorite}
                style={{ cursor: 'pointer' }}
              >
                {playerHeaderInfo?.application?.isFavorite == true ? (
                  <GoStarFill className={Styles.playerStarIcon} />
                ) : (
                  <GoStar className={Styles.playerStarIcon} />
                )}
              </div>
            ) : null}
          </div>
          <div>
            <Heading
              label={`${playerHeaderInfo?.data?.meta?.fullName}` || "N/A"}
              variant="heading1"
              className="graphik-medium f40"
            />
            <Heading
              label={playerHeaderInfo?.data?.meta?.position?.abbreviation || "N/A"}
              variant="heading3"
              className="graphik-medium f18"
            />
          </div>
        </div>
      </Row>
      <AddProspectsModal
        show={showSaveModal}
        setShow={setShowSaveModal}
        onDataFromChild={recruitmentTeamNeeds}
      />
    </>
  );
};

export default Profileheader;
