import { useState } from "react";
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import { useNavigate } from "react-router-dom";

interface IRecruitingStatsTable {
  data?: any,
  title?: string,
  navigatePlayerTo?: string,
  status?: string,
}

const RecruitingFreeAgentsTable = ({ data, title, navigatePlayerTo, status }: IRecruitingStatsTable) => {
  const navigate = useNavigate();
  const [visibleRows, setVisibleRows] = useState(11);

  const handleClick = (id: string) => {
    navigate(`${navigatePlayerTo}/${id}?applicantID=undefined`);
  };

  const handleShowMore = () => {
    setVisibleRows((prevRows) => Math.min(prevRows + 11, data?.length));
  };

  const handleShowLess = () => {
    setVisibleRows(11);
  };

  const allRowsVisible = visibleRows >= data?.length;

  return (
    <>
      <div className="row p-0 m-0">
        <div className="col-md-12 p-0 m-0">
          <div className={Styles.tableHeading}>
            <Heading
              label={title ? title : "Player Stats"}
              variant="heading4"
              className="graphik-semibold f16 mt-0 c-white"
            />
          </div>
        </div>
      </div>
      <div className={Styles.TableMainWrapper}>
        <table className="table table-striped">
          <SkeletonLoading
            loaded={status === "pending" ? false : true}
            loader={<PlayerRosterTableLoader rows={1} columns={18} />}
          >
            <thead className={Styles.TableHead}>
              <tr>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"PLAYER"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"POS"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"AGE"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"YOE"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"AAV"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                {data?.[0]?.meta?.stats?.categories?.[0]?.labels.map((label, index) => (
                  <th key={index} style={{ border: "0px" }}>
                    <Heading
                      label={label ? label : "N/A"}
                      variant="heading6"
                      className="graphik-semibold f11"
                    />
                  </th>
                ))}
              </tr>
            </thead>
          </SkeletonLoading>
          <SkeletonLoading
            loaded={status === "pending" ? false : true}
            loader={<PlayerRosterTableLoader rows={10} columns={18} />}
          >
            <tbody className="table-hover">
              {data?.length > 0 ? (
                <>
                  {data.slice(0, visibleRows).map((playerData, rowIndex) => (
                    <tr key={rowIndex} onClick={() => handleClick(playerData?._id)}>
                      <td>
                        <Heading
                          label={playerData?.meta?.fullName ? playerData?.meta?.fullName : "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={playerData?.meta?.position?.abbreviation ? playerData?.meta?.position?.abbreviation : "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={playerData?.age ? playerData?.age : "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={playerData?.meta?.experience?.years ? playerData?.meta?.experience?.years : "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={playerData?.meta?.price ? playerData?.meta?.price : "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      {playerData?.meta?.stats?.categories?.[0]?.totals.map((item, colIndex) => (
                        <td key={colIndex}>
                          <Heading
                            label={item ? item : "N/A"}
                            variant="heading4"
                            className="graphik-reg f14"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                  {visibleRows < data.length && (
                    <tr onClick={handleShowMore} style={{ cursor: 'pointer' }}>
                      <td colSpan={data[0]?.meta?.stats?.categories?.[0]?.labels.length + 5} style={{ textAlign: 'center' }}>
                        <Heading
                          label="Show More"
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                    </tr>
                  )}
                  {allRowsVisible && visibleRows > 11 && (
                    <tr onClick={handleShowLess} style={{ cursor: 'pointer' }}>
                      <td colSpan={data[0]?.meta?.stats?.categories?.[0]?.labels.length + 5} style={{ textAlign: 'center' }}>
                        <Heading
                          label="Show Less"
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                    </tr>
                  )}
                </>
              ) : (
                <tr>
                  <td colSpan={100} style={{ textAlign: 'center' }}>
                    <Heading
                      label="Data is not available"
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </SkeletonLoading>
        </table>
      </div>
    </>
  );
};

export default RecruitingFreeAgentsTable;