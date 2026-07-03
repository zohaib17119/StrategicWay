
import WorkspaceListMLB from '../WorkspaceListMLB';
import WorkspaceListNFL from '../WorkspaceListNFL';
import WorkspaceListNBA from '../WorkspaceListNBA';
import { useAppSelector } from 'src/store';


const RenderWorspaceSports = () => {
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

  return (
    <div>
      {selectedSportsModule ==="washington-wizards" || selectedSportsModule ==="minnesota-timberwolves" || selectedSportsModule ==="la-clippers" || selectedSportsModule ==="atlanta-hawks"
        ? (<>
        <WorkspaceListNBA/>
        </>
      ) : selectedSportsModule === 'atlanta-falcons'
            ? (<>
            <WorkspaceListNFL/>

            </>) : selectedSportsModule === 'atlanta-braves' || selectedSportsModule === 'philadelphia-phillies'
                ? (<>
                <WorkspaceListMLB/> 
                </>) : null}
    </div>
  )
}

export default RenderWorspaceSports