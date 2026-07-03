import React, { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import { useAppSelector } from "src/store";
import SearchProspectModal from "./SearchProspectModal";
import Search from "src/components/common/Search";

interface IRecruitingStatsTable {
  data?: any;
  title?: string;
  navigatePlayerTo?: string;
  playerStatus?: string;
  positionId?: string;
}

const ProspectTable = ({
  data,
  title,
  navigatePlayerTo,
  playerStatus,
  positionId,
}: IRecruitingStatsTable) => {
  const navigate = useNavigate();
  const [visibleRows, setVisibleRows] = useState(2);
  const [visibleRowsForSearch, setvisibleRowsForSearch] = useState(2);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);
  const [searchText, setSearchText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const [playerId, setPlayerId] = useState<string | null>(null);
  const isFirstRender = useRef(true);

  const {
    store: { addPlayersBySearch, status },
    addProspects,
    searchProspectsToAdd,
  } = useSportsRecruitment();

  const fetchTasks = async () => {
    const body = {
      search: searchText ? searchText:"c",
    };
    await searchProspectsToAdd(selectedSports, body);
  };

  useEffect(() => {
    fetchTasks();
  }, [selectedSports]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const delay = setTimeout(() => {
      fetchTasks();
    }, 1200);
    return () => clearTimeout(delay);
  }, [searchText]);

  const handleChange = (e: any) => {
    const searchValue = e?.target?.value;
    setSearchText(searchValue);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleClick = (id: string) => {
    setPlayerId(id);
    setSelectedRowId(selectedRowId === id ? null : id);
    navigate(`${navigatePlayerTo}/${id}`);
  };

  const onSubmit = async (event: React.FormEvent) => {
    setIsLoading(true);
    event.preventDefault();
    if (!positionId || !playerId) return;

    const body = {
      positionId: positionId,
      playerId: playerId,
    };
    await addProspects(body);
    navigate('/sports-recruiting/team-needs');
    setIsLoading(false);
  };

  const handleShowMore = () => {
    setVisibleRows((prevRows) => Math.min(prevRows + 2, data?.length));
  };

  const handleShowLess = () => {
    setVisibleRows(2);
  };

  const allRowsVisible = visibleRows >= data?.length;

  //for Search
  const handleShowMoreSearch = () => {
    setvisibleRowsForSearch((prevRows) =>
      Math.min(prevRows + 2, addPlayersBySearch?.length)
    );
  };

  const handleShowLessSearch = () => {
    setvisibleRowsForSearch(2);
  };

  const allRowsVisibleForSearch =
    visibleRowsForSearch >= addPlayersBySearch?.length;

  return (
    <>
      <Col md={12}>
        <div className={Styles.positionDetailsContainer}>
          <Row className="d-flex align-items-center justify-content-between mt-4">
            <Col md={6}>
              <div className="py-3 d-flex align-items-center justify-content-start">
                <Heading
                  label="Prospects"
                  variant="heading2"
                  customClasses="graphik-medium f28 mb-4"
                />
              </div>
            </Col>
            <Col md={6}>
              <Search
                placeholder="Add Player"
                icon={true}
                variant="search1"
                iconColor="primary"
                onChange={handleOpenModal}
              />
            </Col>
          </Row>
        </div>
      </Col>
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
            loaded={playerStatus === "pending" ? false : true}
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
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"INTERVIEW DATE"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"RATING"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
                <th style={{ border: "0px" }}>
                  <Heading
                    label={"NOTES"}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
              </tr>
            </thead>
          </SkeletonLoading>
          <SkeletonLoading
            loaded={playerStatus === "pending" ? false : true}
            loader={<PlayerRosterTableLoader rows={1} columns={18} />}
          >
            <tbody className="table-hover">
              {data?.length > 0 ? (
                <>
                  {data.slice(0, visibleRows).map((playerData, rowIndex) => (
                    <tr
                      key={rowIndex}
                      onClick={() => handleClick(playerData?._id)}
                    >
                      <td>
                        <Heading
                          label={playerData?.playerId?.meta?.fullName ?? "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={
                            playerData?.playerId?.meta?.position
                              ?.abbreviation ?? "--"
                          }
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={playerData?.playerId?.meta?.team ?? "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={
                            playerData?.playerId?.meta?.stats?.categories?.[0]
                              ?.totals?.[17] ?? "--"
                          }
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={
                            playerData?.playerId?.meta?.stats?.categories?.[0]
                              ?.totals?.[11] ?? "--"
                          }
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={
                            playerData?.playerId?.meta?.stats?.categories?.[0]
                              ?.totals?.[12] ?? "--"
                          }
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={playerData?.playerStatus ?? "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={playerData?.interviewDate ?? "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={playerData?.rating ?? "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                      <td>
                        <Heading
                          label={playerData?.notes ?? "--"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                    </tr>
                  ))}
                  {visibleRows < data.length && (
                    <tr onClick={handleShowMore} style={{ cursor: "pointer" }}>
                      <td colSpan={10} style={{ textAlign: "center" }}>
                        <Heading
                          label="Show More"
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                    </tr>
                  )}
                  {allRowsVisible && visibleRows > 2 && (
                    <tr onClick={handleShowLess} style={{ cursor: "pointer" }}>
                      <td colSpan={10} style={{ textAlign: "center" }}>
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
                  <td
                    colSpan={100}
                    style={{ textAlign: "center" }}
                    onClick={handleOpenModal}
                  >
                    <Heading
                      label="Add Prospects+"
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </SkeletonLoading>
        </table>
        <SearchProspectModal
          isModalOpen={isModalOpen}
          handleCloseModal={handleCloseModal}
          handleChange={handleChange}
          handleClick={handleClick}
          handleShowMoreSearch={handleShowMoreSearch}
          handleShowLessSearch={handleShowLessSearch}
          onSubmit={onSubmit}
          addPlayersBySearch={addPlayersBySearch}
          selectedRowId={selectedRowId}
          isLoading={isLoading}
          status={status}
          visibleRowsForSearch={visibleRowsForSearch}
          allRowsVisibleForSearch={allRowsVisibleForSearch}
        />
      </div>
    </>
  );
};

export default ProspectTable;