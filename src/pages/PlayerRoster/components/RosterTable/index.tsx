import React from "react";
import Styles from "../rosters.module.scss";
import Heading from "src/components/common/Heading";
import { useNavigate } from "react-router-dom";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import { useAppSelector } from "src/store";


const RosterTable = ({ data, title }) => {
  const navigate = useNavigate();
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);
  
  const handleClick = (id) => {
    navigate(`/roster/playerstats/${id}`);
  }

  // Function to get the correct ID based on sports module
  const getPlayerId = (item) => {
    if (selectedSports === "mlb") {
      return item?.id;
    }
    return item?._id;
  }

  console.log("data in roster table", data);
  return (
    <>
      <div className="row p-0 m-0">
        <div className="col-md-12 p-0 m-0">
          <div className={Styles.tableHeading}>
            <Heading
              label={title}
              variant="heading4"
              className="graphik-semibold f16 mt-0 c-white"
            />
          </div>
        </div>
      </div>
      <div className={Styles.TableMainWrapper}>
        <table className="table table-striped" style={{ border: '0px' }}>
          <thead className={Styles.TableHead}>
            <tr>
              <th style={{ border: '0px' }}>
                <Heading
                  label={"PLAYER"}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
              <th style={{ border: '0px' }}>
                <Heading
                  label={"NO."}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
              <th style={{ border: '0px' }}>
                <Heading
                  label={"POS"}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
              <th style={{ border: '0px' }}>
                <Heading
                  label={"HEIGHT"}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
              <th style={{ border: '0px' }}>
                <Heading
                  label={"WEIGHT"}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
              <th style={{ border: '0px' }}>
                <Heading
                  label={"AGE"}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
              <th style={{ border: '0px' }}>
                <Heading
                  label={"EXP"}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
              <th style={{ border: '0px' }}>
                <Heading
                  label={"SCHOOL"}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
            </tr>
          </thead>
          <SkeletonLoading loaded={data?.count > 0 } loader={<PlayerRosterTableLoader rows={14} columns={8} />}>
            <tbody className="table-hover">
              {data?.data?.players?.map((item, index) => (
                <tr key={index} className={Styles.trHover} onClick={() => handleClick(getPlayerId(item))} >
                  <td style={{ border: '0px' }}>
                    <Heading
                      label={item?.fullName || "N/A"}
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                  <td style={{ border: '0px' }}>
                    <Heading
                      label={item?.jersey ? `#${item?.jersey}` : 'N/A'}
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                  {
                    selectedSportsModule === "atlanta-falcons" ? (
                      <td style={{ border: '0px' }}>
                        <Heading
                          label={item?.position?.name || "N/A"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                    ) :
                      <td style={{ border: '0px' }}>
                        <Heading
                          label={item?.position?.name || "N/A"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                  }

                  <td style={{ border: '0px' }}>
                    <Heading
                      label={item?.height || "N/A"}
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                  <td style={{ border: '0px' }}>
                    <Heading
                      label={item?.weight || "N/A"}
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                  <td style={{ border: '0px' }}>
                    <Heading
                      label={item?.age}
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                  <td style={{ border: '0px' }}>
                    <Heading
                      label={item?.experience?.years || "N/A"}
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                  <td style={{ border: '0px' }}>
                    <Heading
                      label={item?.meta?.extraData?.playerInfo?.college || "N/A"}
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                </tr>
              ))}

            </tbody>
          </SkeletonLoading>
        </table>
      </div>
      {/* <div className={`row row-cols-12 my-3 text-center`}>
        <PaginationComponent
          currentPage={1}
          limit={limit}
          setCurrentPage={() => { }}
          total={10}
        />
      </div> */}
    </>
  );
};

export default RosterTable;
