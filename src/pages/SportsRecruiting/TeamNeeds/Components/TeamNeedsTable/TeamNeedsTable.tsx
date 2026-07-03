import { useState, useEffect } from "react";
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import { useNavigate } from "react-router-dom";

interface IDraftsTable {
    data?: any,
    title?: string,
    navigatePlayerTo?: string,
    status?: string,
}

const TeamNeedsTable = ({ data, title, navigatePlayerTo, status }: IDraftsTable) => {
    const navigate = useNavigate();

    const [rowStatus, setRowStatus] = useState<{ [key: string]: string }>({});
    const [visibleRows, setVisibleRows] = useState(8);

    // Load initial status from local storage
    useEffect(() => {
        const savedStatus = localStorage.getItem("rowStatus");
        if (savedStatus) {
            setRowStatus(JSON.parse(savedStatus));
        }
    }, []);

    // Save status to local storage whenever it changes
    const updateStatus = (updatedStatus: { [key: string]: string }) => {
        setRowStatus(updatedStatus);
        localStorage.setItem("rowStatus", JSON.stringify(updatedStatus));
    };

    // Handle dropdown change
    const handleStatusChange = (id: string, newStatus: string) => {
        const updatedStatus = { ...rowStatus, [id]: newStatus };
        updateStatus(updatedStatus);
    };

    const handleClick = (id: string) => {
        navigate(`${navigatePlayerTo}/${id}`);
    };

    const handleShowMore = () => {
        setVisibleRows((prev) => Math.min(prev + 8, data?.positions?.length));
    };

    const handleShowLess = () => {
        setVisibleRows(8);
    };

    const allRowsVisible = visibleRows >= (data?.positions?.length || 0);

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
                <table className="table table-striped" style={{ border: "0px" }}>
                    <SkeletonLoading
                        loaded={status !== "pending"}
                        loader={<PlayerRosterTableLoader rows={6} columns={5} />}
                    >
                        <thead className={Styles.TableHead}>
                            <tr>
                                <th style={{ border: "0px" }}>
                                    <Heading
                                        label={"POSITION"}
                                        variant="heading6"
                                        className="graphik-semibold f11"
                                    />
                                </th>
                                <th style={{ border: "0px" }}>
                                    <Heading
                                        label={"SEASON"}
                                        variant="heading6"
                                        className="graphik-semibold f11"
                                    />
                                </th>
                                <th style={{ border: "0px" }}>
                                    <Heading
                                        label={"OPENINGS"}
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
                                        label={"PROSPECTS"}
                                        variant="heading6"
                                        className="graphik-semibold f11"
                                    />
                                </th>
                            </tr>
                        </thead>
                    </SkeletonLoading>
                    <SkeletonLoading
                        loaded={status !== "pending"}
                        loader={<PlayerRosterTableLoader rows={5} columns={5} />}
                    >
                        <tbody className="table-hover">
                            {data?.positions?.length > 0 ? (
                                <>
                                    {data.positions.slice(0, visibleRows).map((playerData, rowIndex) => {
                                        const currentStatus = rowStatus[playerData?._id] || "Open";
                                        const isClosed = currentStatus === "Close";
                                        return (
                                            <tr
                                                key={rowIndex}
                                                style={{
                                                    backgroundColor: isClosed ? "#fff1f1" : "inherit",
                                                    cursor: isClosed ? "not-allowed" : "pointer"
                                                }}
                                            >
                                                <td style={{ border: "0px" }} onClick={() => handleClick(playerData?._id)}>
                                                    <Heading
                                                        label={playerData?.positionTitle || "--"}
                                                        variant="heading4"
                                                        className="graphik-reg f14"
                                                    />
                                                </td>
                                                <td style={{ border: "0px" }}>
                                                    <Heading
                                                        label={playerData?.season || "--"}
                                                        variant="heading4"
                                                        className="graphik-reg f14"
                                                    />
                                                </td>
                                                <td style={{ border: "0px" }}>
                                                    <Heading
                                                        label={playerData?.openings || "--"}
                                                        variant="heading4"
                                                        className="graphik-reg f14"
                                                    />
                                                </td>
                                                <td style={{ border: "0px" }}>
                                                    <select
                                                        value={currentStatus}
                                                        onChange={(e) => handleStatusChange(playerData?._id, e.target.value)}
                                                        disabled={false}
                                                        className={Styles.positionStatusDropdown}
                                                    >
                                                        <option value="Open">Open</option>
                                                        <option value="Close">Close</option>
                                                    </select>
                                                </td>
                                                <td style={{ border: "0px" }}>
                                                    <Heading
                                                        label={playerData?.applicantCount || "--"}
                                                        variant="heading4"
                                                        className="graphik-reg f14"
                                                    />
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    {visibleRows < data?.positions?.length && (
                                        <tr onClick={handleShowMore} style={{ cursor: 'pointer' }}>
                                            <td colSpan={5} style={{ textAlign: 'center' }}>
                                                <Heading
                                                    label="Show More"
                                                    variant="heading4"
                                                    className="graphik-semibold f14"
                                                />
                                            </td>
                                        </tr>
                                    )}
                                    {allRowsVisible && visibleRows > 8 && (
                                        <tr onClick={handleShowLess} style={{ cursor: 'pointer' }}>
                                            <td colSpan={5} style={{ textAlign: 'center' }}>
                                                <Heading
                                                    label="Show Less"
                                                    variant="heading4"
                                                    className="graphik-semibold f14"
                                                />
                                            </td>
                                        </tr>
                                    )}
                                </>
                            ) : (
                                <tr>
                                    <td colSpan={5} style={{ textAlign: 'center' }}>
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

export default TeamNeedsTable;
