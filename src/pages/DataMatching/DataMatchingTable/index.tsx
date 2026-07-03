import React, { useState } from "react";
import styles from "./styles.module.scss";
import { FaSearch, FaTimes } from "react-icons/fa";
import DataMatchingLoader from "src/components/SkeltonLoaders/DataMatchingLoader";
import { useGds } from "src/hooks/form/useGds";

interface UnmatchedDataRow {
  facility_name: string;
  exam_group: string;
  smonth: string;
  viewLink: string;
}

interface DataMatchingTableProps {
  data: UnmatchedDataRow[] | null; // Allow null to indicate loading state
  title: string;
  changeViewExplorer: (
    facilityName: string,
    examGroup: string,
    month: string
  ) => void;
}

const DataMatchingTable: React.FC<DataMatchingTableProps> = ({
  data,
  title,
  changeViewExplorer,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const {
    store: {
      unmatchedStatus,
      matchedStatus,
    }

  } = useGds();
  // Filter data based on search term
  const filteredData = data?.filter(
    (row) =>
      row.facility_name.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const clearSearch = () => setSearchTerm("");

  return (
    <div className={styles.DataMatchingTable}>
      <div className="d-flex align-items-center justify-content-between mb-3">
        {/* <Heading label={title} variant="heading2" className="mb-2 mt-4 dataHeading" /> */}
        <h2 className={styles.dataHeading}>{title}</h2>
        <div className={`${styles.searchContainer} d-flex align-items-center`}>
          <FaSearch className={styles.searchIcon} />
          <input
            type="text"
            className="form-control"
            placeholder="Search by Facility or EG"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <FaTimes className={styles.clearIcon} onClick={clearSearch} />
          )}
        </div>
      </div>

      {/* Header Table */}
      <table className={`${styles.headerTable} w-full`}>
        <colgroup>
          <col style={{ width: "40%" }} />
          {/* <col style={{ width: "30%" }} /> */}
          <col style={{ width: "40%" }} />
          <col style={{ width: "20%" }} />
        </colgroup>
        <thead>
          <tr>
            <th>FACILITY NAME</th>
            {/* <th>EXAM GROUP</th> */}
            <th>MONTH</th>
            <th></th>
          </tr>
        </thead>
      </table>

      {/* Body Table inside scrollable container */}
      <div className={`${styles.scrollableBody} ${styles.dataTableScrollBody} `}>
        {(unmatchedStatus || matchedStatus) == "pending" ? (
          <DataMatchingLoader rows={5} />
        ) : (
          <table className={`${styles.bodyTable} w-full`}>
            <colgroup>
              <col style={{ width: "40%" }} />
              {/* <col style={{ width: "30%" }} /> */}
              <col style={{ width: "40%" }} />
              <col style={{ width: "20%" }} />
            </colgroup>
            <tbody>
              {filteredData?.map((row, index) => (
                <tr key={index}>
                  <td>{row.facility_name}</td>
                  {/* <td>{row.exam_group}</td> */}
                  <td>{row.smonth}</td>
                  <td>
                    <a
                      onClick={() =>
                        changeViewExplorer(
                          row.facility_name,
                          row.exam_group,
                          row.smonth
                        )
                      }
                      href={row.viewLink}
                      className="c-primary d-flex justify-content-center cursor-pointer"
                    >
                      <span> View</span>
                    </a>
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

export default DataMatchingTable;