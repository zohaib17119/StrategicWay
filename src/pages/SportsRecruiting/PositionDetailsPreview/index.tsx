import { useEffect } from "react";
import Styles from "./styles.module.scss";
import SearchComponent from "src/components/SearchComponent";
import { Col, Row } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import { useAppSelector } from "src/store";
import ProspectTable from "./components/Prospect";

const PositionDetails = () => {
  const navigate = useNavigate();
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);

  const {
    store: {
      sportsPositionById,
      prospects,
      status
    },
    getRecruitmentSportsTeamNeeds,
    getSportsPositionByPlayerId,
    getSportsProspectsByPostion,
  } = useSportsRecruitment();

  const params = useParams();
  const position_id = params.id;

  // Retrieve form data from location state for preview mode
  const formLocation = useLocation();
  const isPreviewMode = position_id === "preview";
  const {
    positionTitle,
    experience,
    skills,
    location,
    season,
    openings,
    positionDescription,
  } = formLocation.state || {};

  // Fetch data based on position ID if not in preview mode
  useEffect(() => {
    if (!isPreviewMode) {
      getSportsPositionByPlayerId(position_id);
    } else {
      getRecruitmentSportsTeamNeeds('');
    }
  }, [position_id, isPreviewMode, selectedSports]);
  useEffect(() => {
     getSportsProspectsByPostion(position_id);
  },[position_id]);

  const playerData = sportsPositionById?.data;
  const positionId = sportsPositionById?.data?._id;
  return (
    <>
      <Row>
        <Col md={12}>
          <div className={Styles.positionDetailsContainer}>
            <Row>
              <Heading
                label={isPreviewMode ? positionTitle : playerData?.positionTitle}
                variant="heading2"
                customClasses="graphik-medium f28 mb-4"
              />
              <Col md={12}>
                <div className={Styles.detailsGrid}>
                  <div className={Styles.detailItem}>
                    <p className={Styles.detailLabel}>Experiences</p>
                    <p className={Styles.detailValue}>{isPreviewMode ? experience : playerData?.experience}</p>
                  </div>
                  <div className={Styles.detailItem}>
                    <p className={Styles.detailLabel}>Season Year</p>
                    <p className={Styles.detailValue}>{isPreviewMode ? season : playerData?.season}</p>
                  </div>
                  <div className={Styles.detailItem}>
                    <p className={Styles.detailLabel}>Openings</p>
                    <p className={Styles.detailValue}>{isPreviewMode ? openings : playerData?.openings}</p>
                  </div>
                  <div className={Styles.detailItem}>
                    <p className={Styles.detailLabel}>Location</p>
                    <p className={Styles.detailValue}>{isPreviewMode ? location : playerData?.location}</p>
                  </div>
                  <div className={Styles.detailItem}>
                    <p className={Styles.detailLabel}>Skills</p>
                    <p className={Styles.detailValue}>
                      {isPreviewMode ? skills.join(", ") : playerData?.skills.join(", ")}
                    </p>
                  </div>
                </div>
              </Col>
              <Col md={12}>
                <div className={Styles.positionDescription}>
                  <p className={Styles.detailLabel}>Position Description</p>
                  <p>{isPreviewMode ? positionDescription : playerData?.positionDescription}</p>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
        <Row>
          <div className={Styles.positionDetailsContainer}>
            <Col md={12}>
            <ProspectTable title="Draft" navigatePlayerTo="/roster/player-prospect" data={prospects} playerStatus={status} positionId={positionId} />
            </Col>
          </div>
        </Row>
        <Col md={2}>
          <div className={Styles.positionDetailsContainer}>
            <Button
              variant="outlined"
              label="Back"
              color="primary"
              size="medium"
              type="button"
              onClick={() => navigate(-1)}
            />
          </div>
        </Col>
      </Row>
    </>
  );
};

export default PositionDetails;
