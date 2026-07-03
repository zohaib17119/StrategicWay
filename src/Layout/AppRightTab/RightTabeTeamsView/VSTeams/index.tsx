import { useNavigate } from "react-router-dom";
import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading';
import { useAppSelector } from 'src/store';

const VSTeams = ({VSHeading,teamsInfo,ShowVSAndUnderLine}) => {
    const navigate = useNavigate()
    const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

  return (
    <div>
       <div className={Styles.RosterMatchUpContainer}>
          <Heading
            label={VSHeading}
            variant="heading4"
            className='text-uppercase'
          />
          <div className={Styles.RosterMatchUp}>
            <div className={Styles.RosterMatchBox}>
              <img fetchPriority="high" decoding="async"className={Styles.MatchUpRosterImg} src={teamsInfo[0]?.team1} />
              <p className={`${Styles.ViewRoster} f16 graphik-reg ${selectedSportsModule === "atlanta-falcons" ? 'c-gray':'c-primary'}`}
              onClick={() => navigate("/roster")}
              >{teamsInfo[0].firstTeam}</p>
            </div>
            <div className={Styles.RosterMatchBox}>
            {ShowVSAndUnderLine?
                <p className='f20 graphik-semibold'>VS</p>
            :null}
            </div>
            <div className={Styles.RosterMatchBox}>
              <img fetchPriority="high" decoding="async"className={Styles.MatchUpRosterImg} src={teamsInfo[0]?.team2} />
              <p className={`${Styles.ViewRoster} f16 graphik-reg ${selectedSportsModule === "atlanta-falcons" ? 'c-gray':'c-primary'}`}
              onClick={() => navigate("/roster/rosterbyid")}
              >{teamsInfo[0].secondTeam}</p>
            </div>
          </div>
        </div>
        {ShowVSAndUnderLine?
        <hr className={`${Styles.hrLine} ${selectedSportsModule === "atlanta-falcons" ? 'c-silver':'c-primary'}`}/> 
        :null}   
    </div>

  )
}

export default VSTeams