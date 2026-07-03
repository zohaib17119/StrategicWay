import timberLogo from 'src/assets/Minnesota_Timberwolves_logo.svg.png';
import Styles from './styles.module.scss'
import { RootState, useAppSelector } from 'src/store';

const RecommendedVSTeams = () => {
    const workspace = useAppSelector((state : RootState) => state.Workspace.workspace);
  return (
    <div>
       <div className={Styles.RosterMatchUpContainer}>
          <div className={Styles.RosterMatchUp}>
            <div className={Styles.RosterMatchBox}>
              <img fetchPriority="high" decoding="async"className={Styles.MatchUpRosterImg}  src={timberLogo} />
            </div>
            <div className={Styles.RosterMatchBox}>
              <p className='f12 graphik-semibold'>VS</p>
            </div>
            <div className={Styles.RosterMatchBox}>
              <img fetchPriority="high" decoding="async"className={Styles.MatchUpRosterImg} src={workspace?.photoUri} />
            </div>
          </div>
        </div> 
    </div>

  )
}

export default RecommendedVSTeams