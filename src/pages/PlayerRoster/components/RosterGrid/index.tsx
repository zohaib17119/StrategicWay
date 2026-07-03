import styles from "../rosters.module.scss";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import { useNavigate } from "react-router-dom";
import PlayerRosterGridLoader from "src/components/SkeltonLoaders/PlayerRosterGridLoader";
import SkeletonLoading from "src/components/SkeletonLoading";
import defaultAvatar from 'src/assets/Default-Avatar.png'
import { useAppSelector } from "src/store";

const CardGrid = ({ data }) => {
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);

  const navigate = useNavigate();
  const handleClick = (id) => {
    navigate(`/roster/playerstats/${id}`);
  };
  const handlePlayerId = (player) => {
    if (selectedSports === "mlb") {
      return player?.id;
    }
    return player?._id;
  }

  const myDataCount = data?.count;
  return (
    <SkeletonLoading
      loaded={myDataCount > 0}
      loader={<PlayerRosterGridLoader />}
    >
      <div className={styles.container}>
        <div className="row justify-content-center">
          {data?.data?.players?.map((player, index) => (
            <div
              key={index}
              className=" col-xl-3 col-lg-4 col-sm-6 d-flex justify-content-center mb-4"
            >
              <div className={styles.playerCard}>
                <img
                  src={player?.headshot?.href || defaultAvatar}
                  alt={player?.firstName}
                  className={styles.playerImage}
                />
                <div className={`${styles.PlayersDetails} mt-4`}>
                  <div className="d-flex align-items-center justify-content-between mx-4">
                    <Heading
                      label={player?.firstName || "N/A"}
                      variant="heading4"
                      className="graphik-medium f20"
                    />
                    <Heading
                      label={
                        player?.jersey
                          ? `#${player?.jersey}`
                          : "N/A"
                      }
                      variant="heading4"
                      className="graphik-semibold f26"
                    />
                  </div>
                  <div className="d-flex align-items-center justify-content-between mx-4">
                    <Heading
                      label={player?.lastName || "N/A"}
                      variant="heading4"
                      className="graphik-medium f20"
                    />
                    <Heading
                      label={`${player?.position?.name}` || "N/A"}
                      variant="heading4"
                      className="graphik-medium f14"
                    />
                  </div>
                </div>
                <div className={styles.cardContent}>
                  <Button
                    label="Player Bio"
                    variant="filled"
                    customClasses="playerBioButton"
                    size="smallBtn"
                    color="secondary"
                    onClick={() => handleClick(handlePlayerId(player))}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkeletonLoading>
  );
};

export default CardGrid;
