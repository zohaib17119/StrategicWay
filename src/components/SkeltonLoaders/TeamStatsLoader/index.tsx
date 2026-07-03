import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const TeamStatsLoader = ({ rows = 5, columns = 8 }) => {
  return (
    <tbody>
      {[...Array(rows)].map((_, rowIndex) => (
        <tr key={rowIndex}>
          {[...Array(columns)].map((_, colIndex) => (
            <td key={colIndex} style={{borderBottom: 'none'}}>
              <Skeleton width="100%" height={120} />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
};

export default TeamStatsLoader;