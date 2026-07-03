import { useState, memo } from "react";
import Button from "../Button";
import Heading from "../Heading";
import Styles from "./styles.module.scss";
import { Col, Row } from "react-bootstrap";
import RecommendedVSTeams from "./Components/RecommendedVSTeams";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import PlayersAndTeamAvatar from "../PlayersAndTeamAvatar";
const player1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nba/nbaplayer-1.png";
const player2 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nba/hawk-2.png";
import { useAppSelector } from "src/store";
import { useDispatch } from "react-redux";
import { setMeta } from "src/store/apps/SportsRecommendationAction";


function SportsRecommendation({ buttonLabel = 'Create Task', varient, ...props }: { meta?:any, recommendation?: any, buttonLabel?: string, percentage?: string, dueDate?: string, varient?: string, heading?: string, subHeading?: string, text?: string, buttonAction?: any, goals?: any, teamImge?: any, playImage?: any, headingSecondary?: string | null, textSecondary?: string | null, key?: any, index?: any }) {
  const [showTaskOffCanvas, setShowTaskOffCanvas] = useState(false);
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  const dispatch = useDispatch();

  const handleGetActionClick = () => {
    dispatch(setMeta(props));
  };
  const truncateText = (text: string, maxLines: number) => {
    const lines = text.split('\n');
    if (lines.length > maxLines) {
      return lines.slice(0, maxLines).join('\n') + '...';
    }
    return text;
  };
  return (
    <>
      <div className={`${Styles.recommendationsMain} ${Styles[varient]}`}>
        <Heading label={props.subHeading} className={Styles.FunctionHeading} variant="heading6" customClasses="f12 text-uppercase" />
        <Row>
          <Col lg={3}>
            <img fetchPriority="high" decoding="async"src={props.playImage} alt="Logo" className={Styles.robiBlueGif} />
          </Col>
          <Col lg={9}>
            <Heading label={props.headingSecondary || props.heading} className={Styles.RecommendationHeading} variant="heading4" />
            <p className={Styles.RecommendationDescription}> {truncateText(props.textSecondary || props.text, 3)} </p>
          </Col>
        </Row>
        <Row>
          <Col lg={6} className="mt-4">
            <Button label={buttonLabel} onClick={handleGetActionClick} variant="filled" className="f14 p-0 m-0" customClasses="PlayerRecomTakeActionBtn" />
             {/* <button>Get Action</button> */}
          </Col>
          <Col lg={6}>
            <RecommendedVSTeams/>
          </Col>
        </Row>
      </div>
      {(selectedSportsModule === "washington-wizards" || selectedSportsModule === "minnesota-timberwolves") || selectedSportsModule ==="la-clippers" && props.key === 0 ? (
        <div className={`${Styles.recommendationsMain} ${Styles[varient]}`}>
          <Heading
            label={'STARTING LINEUP'}
            variant="heading6"
            customClasses="f12 text-uppercase c-primary"
          />
          <Heading
            label={'Vukcevic & Bagley III'}
            className={Styles.RecommendationHeading}
            variant="heading4"
          />
          <Row>
            <Col className="d-flex align-items-center mt-1 mb-2">
              <PlayersAndTeamAvatar
                image={player1}
                name={'player1'}
                size="m-small-1"
                varaint="round"
                bgColor='blue'
              />
              <FaArrowRightArrowLeft className='f20' style={{ margin: '10px' }} />
              <PlayersAndTeamAvatar
                image={player2}
                name={'player2'}
                size="m-small-1"
                varaint="round"
                bgColor='blue'
              />
            </Col>
          </Row>
          <Row>
            <Col>
              <p className={Styles.RecommendationDescription}>
                {/* {props.textSecondary || props.text}  */}
                Based on recent performance metrics and the upcoming matchup, it is recommended that Tristan Vukcevic start over Marvin Bagley III.
              </p>
            </Col>
          </Row>
          <Row>
            <Col lg={6} className="mt-2">
              <Button label={buttonLabel} onClick={() => { setShowTaskOffCanvas(true) }} variant="filled" className="f14 p-0 m-0" customClasses="PlayerRecomTakeActionBtn" />
            </Col>
          </Row>
        </div>
      ) : null}
    </>

  );
}

export default memo(SportsRecommendation);
