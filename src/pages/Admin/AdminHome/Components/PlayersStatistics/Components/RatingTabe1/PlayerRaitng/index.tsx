import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import PlayersAndTeamAvatar from "src/components/common/PlayersAndTeamAvatar";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerAvatarLoader from "src/components/SkeltonLoaders/PLayerAvatarLoader";
import { useSports } from "src/hooks/form/useSports";

// Replace with the actual path to your default avatar image
const PlayerRating = ({ player }) => {
  const { store: { teamLeaders } } = useSports(null);

  return (
    <div className={`${Styles.playerProfile}`}>
      <Heading
        label={player?.points || "N/A"}
        variant="heading4"
        className="graphik-reg f16 mb-2"
      />
      <SkeletonLoading
        loaded={teamLeaders.count > 0}
        loader={<PlayerAvatarLoader />}
      >
        <div className={`${Styles.profileSection}`} >
          <div className={Styles.userProfile}>
            <PlayersAndTeamAvatar
              image={player?.image}
              name={player?.name}
              size="medium-2"
              varaint="round"
              bgColor={`${player?.sports === "NBA" ? "blue" : "darkRed"}`}
            />
          </div>
          <div className={Styles.profileDetails}>
            <div className={Styles.nameAndNumber}>
              <Heading
                label={player?.name || "N/A"}
                variant="heading4"
                className="graphik-reg f18"
              />
              <Heading
                label={player?.number || "N/A"}
                variant="heading6"
                className="graphik-reg f14 c-gray"
              />
            </div>
            <div className={Styles.stats}>
              <div className={` ${player?.sports === 'NBA' ? 'justify-content-between align-items-center' : ''} ${Styles.averageGoal}`}>
                <Heading
                  label={player?.averageGoal || "N/A"}
                  variant="heading2"
                  className="graphik-medium f36 "
                />
                {
                  player?.sports !== "NBA" ?
                    <Heading
                      label={player?.pointType || "N/A"}
                      variant="heading4"
                      className="graphik-reg f14 c-gray ml-10px"
                    /> :
                    <div>
                      <div className="d-flex">
                        <Heading
                          label={player?.pointType || "N/A"}
                          variant="heading4"
                          className="graphik-reg f14 c-gray ml-10px"
                        />
                        <Heading
                          label={player?.pointValue || "N/A"}
                          variant="heading4"
                          className="graphik-reg f14  ml-10px bold"
                        />
                      </div>
                      <div className="d-flex">
                        <Heading
                          label={player?.pointType2 || "N/A"}
                          variant="heading4"
                          className="graphik-reg f14 c-gray ml-10px"
                        />
                        <Heading
                          label={player?.pointTypeValue2 || "N/A"}
                          variant="heading4"
                          className="graphik-reg f14  ml-10px bold"
                        />
                      </div>
                    </div>

                }


              </div>
            </div>
          </div>
        </div>

      </SkeletonLoading>

    </div>
  );
};

export default PlayerRating;
