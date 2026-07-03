import { useState } from "react";
import Styles from './styles.module.scss';
import Heading from "src/components/common/Heading";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const TeamViewTable = ({TeamType,TeamTableData, TeamTableHeadData}) => {
  const [defenseOpen, setDefenseOpen] = useState(true);
const navigate = useNavigate();
  const toggleDefense = () => setDefenseOpen(!defenseOpen);
 const handlePlayer = () =>{
  navigate('/roster/playerStats')
 }
  return (
    <div className={Styles.dropdownTable}>
      <div>
        <div className={Styles.sectionHeader} onClick={toggleDefense}>
          <h3 className="graphik-semibold f20 text-uppercase">{TeamType}</h3>
          <span>
            {defenseOpen ? (
              <IoIosArrowUp  className="f26" />             
            ) : (
              <IoIosArrowDown className="f26" />
            )}
          </span>
        </div>
        {defenseOpen && (
          <table>
            <thead>
              <tr>
                <th>
                  <Heading
                    label={TeamTableHeadData[0].pos}
                    customClasses="p-0 graphik-medium f14"
                    variant="heading4"
                  />
                </th>
                <th>
                  <Heading
                    label={TeamTableHeadData[0].team1Name}
                    customClasses="p-0 graphik-medium f14"
                    variant="heading4"
                  />
                </th>
                <th>
                  <Heading
                    label={TeamTableHeadData[0].team2Name}
                    customClasses="p-0 graphik-medium f14"
                    variant="heading4"
                  />
                </th>
              </tr>
            </thead>
            <tbody>
              {TeamTableData.map((player, index) => (
                <tr key={index} onClick={handlePlayer} >
                  <td>
                    <Heading
                      label={player.pos}
                      customClasses="p-0 graphik-reg f14"
                      variant="heading4"
                    />
                  </td>
                  <td>
                    <Heading
                      label={player.atlanta}
                      customClasses="p-0 graphik-reg f14"
                      variant="heading4"
                    />
                  </td>
                  <td>
                    <Heading
                      label={player.baltimore}
                      customClasses="p-0 graphik-reg f14"
                      variant="heading4"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default TeamViewTable;
