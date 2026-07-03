import React from "react";
import { Modal } from "react-bootstrap";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import Heading from "src/components/common/Heading";
import Search from "src/components/common/Search";
import Button from "src/components/common/Button";
import Styles from "./styles.module.scss";

interface SearchProspectModalProps {
  isModalOpen: boolean;
  handleCloseModal: () => void;
  handleChange: (e: any) => void;
  handleClick: (id: string) => void;
  handleShowMoreSearch: () => void;
  handleShowLessSearch: () => void;
  onSubmit: (event: React.FormEvent) => void;
  addPlayersBySearch: any[];
  selectedRowId: string | null;
  isLoading: boolean;
  status: string;
  visibleRowsForSearch: number;
  allRowsVisibleForSearch: boolean;
}

const SearchProspectModal: React.FC<SearchProspectModalProps> = ({
  isModalOpen,
  handleCloseModal,
  handleChange,
  handleClick,
  handleShowMoreSearch,
  handleShowLessSearch,
  onSubmit,
  addPlayersBySearch,
  selectedRowId,
  isLoading,
  status,
  visibleRowsForSearch,
  allRowsVisibleForSearch,
}) => {
  return (
    <Modal show={isModalOpen} onHide={handleCloseModal} centered>
      <Modal.Header closeButton>
        <Modal.Title>Search Prospects</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Search
          placeholder="Add Players"
          icon={true}
          variant="search1"
          iconColor="primary"
          onChange={handleChange}
        />
      </Modal.Body>
      <Modal.Footer>
        <table className="table table-striped">
          <SkeletonLoading
            loaded={status === "pending" ? false : true}
            loader={<PlayerRosterTableLoader rows={1} columns={3} />}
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
              </tr>
            </thead>
          </SkeletonLoading>
          <SkeletonLoading
            loaded={status === "pending" ? false : true}
            loader={<PlayerRosterTableLoader rows={2} columns={3} />}
          >
            <tbody className="table-hover">
              {addPlayersBySearch?.length > 0 ? (
                <>
                  {addPlayersBySearch
                    ?.slice(0, visibleRowsForSearch)
                    .map((playerData, rowIndex) => (
                      <tr
                        key={rowIndex}
                        onClick={() => handleClick(playerData?._id)}
                        style={
                          selectedRowId === playerData?._id
                            ? { backgroundColor: "#8eeafffa" }
                            : {}
                        }
                      >
                        <td>
                          <Heading
                            label={playerData?.meta?.displayName ?? "--"}
                            variant="heading4"
                            className="graphik-reg f14"
                          />
                        </td>
                        <td>
                          <Heading
                            label={
                              playerData?.meta?.position?.abbreviation ?? "--"
                            }
                            variant="heading4"
                            className="graphik-reg f14"
                          />
                        </td>
                        <td>
                          <Heading
                            label={playerData?.sport ?? "--"}
                            variant="heading4"
                            className="graphik-reg f14"
                          />
                        </td>
                      </tr>
                    ))}
                  {visibleRowsForSearch < addPlayersBySearch.length && (
                    <tr
                      onClick={handleShowMoreSearch}
                      style={{ cursor: "pointer" }}
                    >
                      <td colSpan={3} style={{ textAlign: "center" }}>
                        <Heading
                          label="Show More"
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                    </tr>
                  )}
                  {allRowsVisibleForSearch && visibleRowsForSearch > 2 && (
                    <tr
                      onClick={handleShowLessSearch}
                      style={{ cursor: "pointer" }}
                    >
                      <td colSpan={3} style={{ textAlign: "center" }}>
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
                  <td colSpan={100} style={{ textAlign: "center" }}>
                    <Heading
                      label="No Data Found"
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </SkeletonLoading>
        </table>
        {addPlayersBySearch?.length > 0 && selectedRowId ? (
          <Button
            label={!isLoading ? "Add to List" : "Adding..."}
            onClick={onSubmit}
            customClasses={`${Styles.postBtn} mt-3`}
          />
        ) : null}
      </Modal.Footer>
    </Modal>
  );
};

export default SearchProspectModal;