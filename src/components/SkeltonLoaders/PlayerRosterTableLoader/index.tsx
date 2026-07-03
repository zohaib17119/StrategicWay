import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

interface IplayerRosterTableLoader{
  rows: number,
  columns: number,
  skeletonHeight?: number
}

const PlayerRosterTableLoader = ({ rows = 5, columns = 8 ,skeletonHeight}:IplayerRosterTableLoader) => {
  return (
    <tbody>
      {[...Array(rows)].map((_, rowIndex) => (
        <tr key={rowIndex}>
          {[...Array(columns)].map((_, colIndex) => (
            <td key={colIndex} style={{borderBottom: 'none'}}>
              <Skeleton width="100%" height={skeletonHeight? skeletonHeight: 20} />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
};

export default PlayerRosterTableLoader;
