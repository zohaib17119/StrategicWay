import { useEffect } from "react";
import Styles from "./styles.module.scss";
import { Col, Row } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import global from "src/global.module.scss";
import SkeletonLoading from "src/components/SkeletonLoading";
import TeamStatsLoader from "src/components/SkeltonLoaders/TeamStatsLoader";
import { useAppSelector } from "src/store";
import { useSports } from "src/hooks/form/useSports";
const TeamStats = ({ teamStats }) => {
  const {store:{teamDataStatus}} = useSports(null);
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  
  let counter = 0;

  useEffect(() => {
    counter++;
  }, [selectedSportsModule])
  console.log("teamStats", teamStats);
  return (
    <div className={global.cardboxshadowqa}>
      <Row className="align-items-center">
        <Col md={12}>
          <div className={Styles.statsHeading}>
            <Heading
              label={
                selectedSportsModule == "washington-wizards" || selectedSportsModule === "minnesota-timberwolves" || selectedSportsModule ==="la-clippers" || selectedSportsModule === "atlanta-hawks"
                  ? `${new Date().getFullYear()} Team Stats`
                  : selectedSportsModule == "atlanta-falcons"
                    ? `${new Date().getFullYear()} Team Stats`
                    : selectedSportsModule == "atlanta-braves" || selectedSportsModule === "philadelphia-phillies"
                      ? `${new Date().getFullYear()} Team Stats`
                      : null
              }
              variant="heading4"
              className="graphik-medium f18 mt-0  "
            />
          </div>
        </Col>
        <table>
          <SkeletonLoading loaded={teamDataStatus === 'success'}
            loader={<TeamStatsLoader rows={3} columns={2} />}>
            <tbody>
              <tr>
                <td className={Styles.statsItem}>
                  <Heading
                    label={teamStats?.name1 || "N/A"}
                    variant="heading4"
                    className="graphik-reg f16"
                  />
                  <Heading
                    label={teamStats?.ts1 || "N/A"}
                    variant="heading2"
                    className="graphik-medium f28"
                  />
                </td>
                <td className={Styles.statsItem}>
                  <Heading
                    label={teamStats?.name2 || "N/A"}
                    variant="heading4"
                    className="graphik-reg f16"
                  />
                  <Heading
                    label={teamStats?.ts2 || "N/A"}
                    variant="heading2"
                    className="graphik-medium f28"
                  />
                </td>
              </tr>
              <tr>
                <td className={Styles.statsItem}>
                  <Heading
                    label={teamStats?.name3 || "N/A"}
                    variant="heading4"
                    className="graphik-reg f16"
                  />
                  <Heading
                    label={teamStats?.ts3 || "N/A"}
                    variant="heading2"
                    className="graphik-medium f28"
                  />
                </td>
                <td className={Styles.statsItem}>
                  <Heading
                    label={teamStats?.name4 || "N/A"}
                    variant="heading4"
                    className="graphik-reg f16"
                  />
                  <Heading
                    label={teamStats?.ts4 || "N/A"}
                    variant="heading2"
                    className="graphik-medium f28"
                  />
                </td>
              </tr>

              <tr>
                <td className={Styles.statsItem}>
                  <Heading
                    label={teamStats?.name5 || "N/A"}
                    variant="heading4"
                    className="graphik-reg f16"
                  />
                  <Heading
                    label={teamStats?.ts5 || "N/A"}
                    variant="heading2"
                    className="graphik-medium f28"
                  />
                </td>
                <td className={Styles.statsItem}>
                  <Heading
                    label={teamStats?.name6 || "N/A"}
                    variant="heading4"
                    className="graphik-reg f16"
                  />
                  <Heading
                    label={teamStats?.ts6 || "N/A"}
                    variant="heading2"
                    className="graphik-medium f28"
                  />
                </td>
              </tr>
            </tbody>
          </SkeletonLoading>

        </table>
      </Row>
    </div>
  );
};

export default TeamStats;
