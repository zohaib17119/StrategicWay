import { useEffect } from "react";
import Heading from "src/components/common/Heading";
import Profileheader from "./components/ProfileHeader/Profileheader";
import PlayerStatsTabs from "./components/PlayerStatsTabs";
import { useParams } from "react-router-dom";
import { useSports } from "src/hooks/form/useSports";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerStatePageLoader from "src/components/SkeltonLoaders/PlayerStatePageLoader";
import { useAppSelector } from "src/store";
const PlayerStats = () => {
  const {
    getPlayerById,
    getPlayerByApiId,
    getplayerVideos,
    store: { playerById, playerVideos, playerStatus, playerByApiId, },
  } = useSports(null);
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);
  console.log("selectedSports", selectedSports)

  const params = useParams();
  const player_id = params.id;
  useEffect(() => {
    if (selectedSports === "mlb") {
      getPlayerByApiId(player_id);
    }
    else {
      getPlayerById(player_id);

    }
  }, [player_id]);
  useEffect(() => {
    getplayerVideos(player_id);
  }, [player_id])
  const playerCount = playerById.count;
  console.log("playerByApiId", playerByApiId)
  return (
    <>
      <Heading
        label={`Player Stats`}
        variant="heading1"
        className="graphik-medium f40 mt-4 mb-3 ps-3"
      />
      <SkeletonLoading
        loaded={playerStatus === 'success'}
        loader={<PlayerStatePageLoader />}
      >
        <Profileheader playerHeaderInfo={selectedSports === "mlb" ? playerByApiId : playerById} />
        <PlayerStatsTabs sportsTeam="NBA" playerInfo={selectedSports === "mlb" ? playerByApiId : playerById} playerVideos={playerVideos} />
      </SkeletonLoading>
    </>
  );
};

export default PlayerStats;
