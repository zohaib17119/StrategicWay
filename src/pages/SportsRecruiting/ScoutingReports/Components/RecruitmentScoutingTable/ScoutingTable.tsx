import { useState } from "react";
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import { useNavigate } from "react-router-dom";
import { GoStarFill } from "react-icons/go";

const statusLabels = {
  Interviewed: (
    <span className="graphik-reg f14">
      <span
        style={{
          height: "10px",
          width: "10px",
          backgroundColor: "var(--yellow)",
          borderRadius: "50%",
          display: "inline-block",
          marginRight: "8px",
        }}
      ></span>
      Interviewed
    </span>
  ),
  Candidate: (
    <span className="graphik-reg f14">
      <span
        style={{
          height: "10px",
          width: "10px",
          backgroundColor: "var(--black)",
          borderRadius: "50%",
          display: "inline-block",
          marginRight: "8px",
        }}
      ></span>
      Candidate
    </span>
  ),
  Applied: (
    <span className="graphik-reg f14">
      <span
        style={{
          height: "10px",
          width: "10px",
          backgroundColor: "var(--gray)",
          borderRadius: "50%",
          display: "inline-block",
          marginRight: "8px",
        }}
      ></span>
      Applied
    </span>
  ),
  Active: (
    <span className="graphik-reg f14">
      <span
        style={{
          height: "10px",
          width: "10px",
          backgroundColor: "var(--gray)",
          borderRadius: "50%",
          display: "inline-block",
          marginRight: "8px",
        }}
      ></span>
      Active
    </span>
  ),
};
interface IDraftsTable {
  data?: any,
  title?: string,
  navigatePlayerTo?: string,
  status?: string,
}

const getRandomRating = () => Math.floor(Math.random() * 5) + 1;

const DraftsTable = ({ data, title, navigatePlayerTo, status }: IDraftsTable) => {

  const navigate = useNavigate();
  const [visibleRows, setVisibleRows] = useState(9);

  const handleClick = (playerId: string,applicantId :string) => {
    navigate(`${navigatePlayerTo}/${playerId}?applicantID=${applicantId}`);
  };

  const handleShowMore = () => {
    setVisibleRows((prevRows) => Math.min(prevRows + 9, data?.data?.length));
  };

  const handleShowLess = () => {
    setVisibleRows(9);
  };

  const allRowsVisible = visibleRows >= data?.data?.length;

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
            loader={<PlayerRosterTableLoader rows={1} columns={9} />}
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
                    label={""}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={""}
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
                    label={"LEAGUE"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"TEAM"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"PPG"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"RPG"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"APG"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"STATUS"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
              </tr>
            </thead>
          </SkeletonLoading>
          <SkeletonLoading
            loaded={status === "pending" ? false : true}
            loader={<PlayerRosterTableLoader rows={10} columns={9} />}
          >
            <tbody className="table-hover">
              {data?.data?.length > 0 ? (
                <>
                  {data.data.slice(0, visibleRows).map((playerData, rowIndex) => {
                    return (
                      <tr key={rowIndex} onClick={() => handleClick(playerData?._id,playerData?.application?._id)}>
                        <td>
                          <Heading
                            label={playerData?.meta?.fullName ? playerData?.meta?.fullName : "--"}
                            variant="heading4"
                            className="graphik-reg f14"
                          />
                        </td>
                        <td>
                          {playerData?.application?.isFavorite == true ? (
                            <span className="c-yellow"><GoStarFill/></span>
                          ) : null}
                        </td>
                        <td>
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
                            label={playerData?.meta?.splits?.filters?.[0]?.options?.[0]?.shortDisplayName ? playerData?.meta?.splits?.filters?.[0]?.options?.[0]?.shortDisplayName : "--"}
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
                            label={playerData?.meta?.extraData?.playerInfo?.PPG ? playerData?.meta?.extraData?.playerInfo?.PPG : "--"}
                            variant="heading4"
                            className="graphik-reg f14"
                          />
                        </td>
                        <td>
                          <Heading
                            label={playerData?.meta?.extraData?.playerInfo?.RPG ? playerData?.meta?.extraData?.playerInfo?.RPG : "--"}
                            variant="heading4"
                            className="graphik-reg f14"
                          />
                        </td>
                        <td>
                          <Heading
                            label={playerData?.meta?.extraData?.playerInfo?.APG ? playerData?.meta?.extraData?.playerInfo?.APG : "--"}
                            variant="heading4"
                            className="graphik-reg f14"
                          />
                        </td>
                        <td>
                        {playerData?.meta?.status?.abbreviation === 'Active' ? statusLabels.Active : 
                          playerData?.meta?.status?.abbreviation === 'Applied' ? statusLabels.Applied :
                          playerData?.meta?.status?.abbreviation === 'Interviewed' ? statusLabels.Interviewed : 
                          "--"}
                        </td>
                      </tr>
                    );
                  })}
                  {visibleRows < data.data.length && (
                    <tr onClick={handleShowMore} style={{ cursor: 'pointer' }}>
                      <td colSpan={10} style={{ textAlign: 'center' }}>
                        <Heading
                          label="Show More"
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                    </tr>
                  )}
                  {allRowsVisible && visibleRows > 9 && (
                    <tr onClick={handleShowLess} style={{ cursor: 'pointer' }}>
                      <td colSpan={10} style={{ textAlign: 'center' }}>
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
                      variant="heading2"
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

export default DraftsTable;
