import { useEffect } from "react";
import Heading from "src/components/common/Heading";
import Profileheader from "./components/ProfileHeader/Profileheader";
import PlayerStatsTabs from "./components/PlayerStatsTabs";
import { useParams, useLocation } from "react-router-dom";
import { useSports } from "src/hooks/form/useSports";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerStatePageLoader from "src/components/SkeltonLoaders/PlayerStatePageLoader";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";

const PlayerStats = () => {
  const params = useParams();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const player_id = params.id;
  const applicant_id = queryParams.get("applicantID");

  const {
    getPlayerById,
    getplayerVideos,
    store: { playerById, playerVideos },
  } = useSports(null);

  const {
    store: { recruitmentTeamNeeds, status },
    getPlayerByIdAndApplicantId,getRecruitmentSportsTeamNeeds
  } = useSportsRecruitment();

  useEffect(() => {
    getPlayerById(player_id);
    getPlayerByIdAndApplicantId(player_id, applicant_id);
    getplayerVideos(player_id);
    getRecruitmentSportsTeamNeeds('');
  }, [player_id, applicant_id]);

  return (
    <>
      <Heading
        label="Player Prospect"
        variant="heading1"
        className="graphik-medium f40 mt-4 mb-3 "
      />
      <SkeletonLoading
        loaded={status !== "pending"}
        loader={<PlayerStatePageLoader />}
      >
        <Profileheader playerHeaderInfo={playerById} recruitmentTeamNeeds={recruitmentTeamNeeds}/>
        <PlayerStatsTabs
          sportsTeam="NBA"
          playerInfo={playerById}
          playerVideos={playerVideos}
        />
      </SkeletonLoading>
    </>
  );
};

export default PlayerStats;
