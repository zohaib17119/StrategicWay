import Styles from './styles.module.scss';
import global from "src/global.module.scss";
import Heading from 'src/components/common/Heading';
import PlayersAndTeamAvatar from 'src/components/common/PlayersAndTeamAvatar';
import { MdOutlineStarPurple500 } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import SkeletonLoading from 'src/components/SkeletonLoading';
import DashboardTopPicksLoader from 'src/components/SkeltonLoaders/RecruitingTopPicksLoader';

const TopPlayersPicks = ({title,players}) => {
  const navigate = useNavigate();
  return (
    <div className={`${Styles.container} ${global.cardboxshadowqa} cursor-pointer`}>
      <Heading label={title} variant='heading3' className='f24 mb-2'/>
      <div className={Styles.playersList}>
        {players.map((player) => (
          <SkeletonLoading loaded={player ? true : false}
          loader={<DashboardTopPicksLoader />}>
          <div key={player.id} className={Styles.playerCard} onClick={() => navigate(`/roster/player-prospect/${player._id}?applicantID=undefined`)}>
            <div className={Styles.playerInfo}>
              <div className={Styles.MyPlayerAvatar}>
                <PlayersAndTeamAvatar
                    image={player?.meta?.headshot?.href}
                    name={player?.meta?.fullName ?? "--"}
                    size='medium-2'
                    varaint='round'
                    bgColor='blue'
                />
                <div className={Styles.playerStar}>
                 <MdOutlineStarPurple500 />
                </div>
              </div>
              <div className={Styles.details}>
                <Heading label={player?.meta?.fullName ?? "--"} variant='heading3' className='f24 '/>
                <Heading label={`${player?.meta?.position?.abbreviation ?? "--"} ${player?.meta?.jersey ?? "--"}`} variant='heading3' className='f19 graphik-reg c-gray'/>
              </div>
            </div>
            <div className={Styles.stats}>
              <div className={Styles.stat}>
                <Heading label={`IQ`} variant='heading3' className='f16 graphik-reg c-gray'/>
                <Heading label={`${player?.meta?.extraData?.playerInfo?.IQ ?? "--"}`} variant='heading3' className='f16'/>
              </div>
              <div className={Styles.stat}>
                <Heading label={`PPG`} variant='heading3' className='f16 graphik-reg c-gray'/>
                <Heading label={`${player?.meta?.extraData?.playerInfo?.PPG ?? "--"}`} variant='heading3' className='f16'/>
              </div>
              {player?.meta?.extraData?.playerInfo?.RPG && (
                <div className={Styles.stat}>
                  <Heading label={`RPG`} variant='heading3' className='f16 graphik-reg c-gray'/>
                  <Heading label={`${player?.meta?.extraData?.playerInfo?.RPG ?? "--"}`} variant='heading3' className='f16'/>
                </div>
              )}
              {player?.meta?.extraData?.playerInfo?.FG && (
                <div className={Styles.stat}>
                  <Heading label={`FG%`} variant='heading3' className='f16 graphik-reg c-gray'/>
                  <Heading label={`${player?.meta?.extraData?.playerInfo?.FG}`} variant='heading3' className='f16'/>
                </div>
              )}
              {player.apg && (
                <div className={Styles.stat}>
                  <Heading label={`APG`} variant='heading3' className='f16 graphik-reg c-gray'/>
                  <Heading label={`${player?.meta?.extraData?.playerInfo?.APG}`} variant='heading3' className='f16'/>
                </div>
              )}
            </div>
          </div>
          </SkeletonLoading>
        ))}
      </div>
    </div>
  );
};

export default TopPlayersPicks;
