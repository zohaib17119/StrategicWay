import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import { useSports } from "src/hooks/form/useSports";
import { useNavigate, useParams } from "react-router-dom";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageContentSkeletonLoader from "src/components/SkeltonLoaders/PageContentSkeletonLoader";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import { IoArrowBack } from "react-icons/io5";

const PlayerAnalysis = () => {
  const {
    getAnalyzePlayer,
    store: { playerAnalysis },
  } = useSports(null);

  const queryParams = useParams();
  const PlayerSlug = queryParams.PlayerSlug;
  const sportsTeam = queryParams.sportsTeam;

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getAnalyzePlayer(PlayerSlug, sportsTeam)
      .finally(() => {
        setLoading(false);
      });
  }, [sportsTeam, PlayerSlug, getAnalyzePlayer]);

  // Check if data is loaded or missing
  const isLoaded = playerAnalysis?.response?.content ? true : false;
  const noData = playerAnalysis == null;

  return (
    <div className={Styles.playerMain}>
      {noData ? (
        <div className={Styles.noDataFoundError}>
          <Heading label="Analyze Player data not found" className="f20 c-secondary"/>
          <Button 
            variant="transparent"
            label="Back to player stats"
            icon={<IoArrowBack />}
            onClick={() => navigate(-1)}
            iconLocation="before"
          />
        </div>
      ) : (
        <div className={Styles.playerAnalysis}>
          <SkeletonLoading
            loaded={isLoaded || noData}
            loader={<PageContentSkeletonLoader />}
          >
            <div
              dangerouslySetInnerHTML={{
                __html: playerAnalysis?.response?.content,
              }}
            />
          </SkeletonLoading>
        </div>
      )}
    </div>
  );
};

export default PlayerAnalysis;
