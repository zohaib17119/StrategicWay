import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { IoChevronUp, IoChevronDown } from "react-icons/io5";
import PacsTableLoader from "src/components/SkeltonLoaders/PacsTableLoader";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { useGds } from "src/hooks/form/useGds";
import PaginationComponent from "src/components/Pagination";

const ViewVendorsLog = () => {
  const location = useLocation();
  const { startDate, endDate, facilityName } = location.state || {};
  const { fetchVendorsData } = useGds();

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  // Map headers to data keys for sorting
  const headerMap = [
    { label: "Patient Id", key: "patient_id" },
    { label: "Study Date", key: "study_date" },
    { label: "Patient Name", key: "patient_name" },
    { label: "Exam Code", key: "exam_desc" },
    { label: "Facility", key: "facility_name" },
    { label: "Price", key: "price" },
  ];
  const [loading, setLoading] = useState(true);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(100); // Default limit
  const [vendorsDataCount, setVendorsDataCount] = useState(0); // Total records count
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetchVendorsData({
          startDate,
          endDate,
          page: currentPage,
          limit: itemsPerPage,
          facilityName,
        });
        const fetchedData = response?.payload?.data?.data || [];
        setData(fetchedData);
        setFilteredData(fetchedData);
        setVendorsDataCount(response?.payload?.data?.total || 0); // Update total count
      } catch (err) {
        console.error("Error fetching Vendors data:", err);
        setError("Failed to fetch Vendors data.");
      } finally {
        setLoading(false);
      }
    };

    if (startDate && endDate) {
      fetchData();
    }
  }, [startDate, endDate, facilityName, currentPage, itemsPerPage]);

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true); // Show the modal
    const element = document.getElementById("pdf-content"); // The content to convert to PDF

    try {
      const canvas = await html2canvas(element!);
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("ViewVendorsLog.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGeneratingPDF(false); // Hide the modal
    }
  };

  const handleLimitChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(event.target.value)); // Update limit
    setCurrentPage(1); // Reset to the first page
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);
    const filtered = data.filter((record) =>
      Object.values(record).some((value) =>
        String(value).toLowerCase().includes(query)
      )
    );
    setFilteredData(filtered);
  };

  // 3-state sort: asc -> desc -> none
  const handleSort = (column) => {
    let order = "asc";
    if (sortColumn === column && sortOrder === "asc") order = "desc";
    else if (sortColumn === column && sortOrder === "desc") order = "none";

    if (order === "none") {
      setSortColumn("");
      setSortOrder("asc");
      setFilteredData([...data]); // Reset to original filtered data
      return;
    }

    setSortColumn(column);
    setSortOrder(order);

    const sortedData = [...filteredData].sort((a, b) => {
      const aValue = a[column] || "";
      const bValue = b[column] || "";

      if (column === "study_date" || column === "patient_dob") {
        // Sort by date
        return order === "asc"
          ? new Date(aValue).getTime() - new Date(bValue).getTime()
          : new Date(bValue).getTime() - new Date(aValue).getTime();
      } else if (column === "price") {
        // Sort numerically for price
        return order === "asc"
          ? Number(aValue) - Number(bValue)
          : Number(bValue) - Number(aValue);
      } else {
        // Sort alphabetically
        return order === "asc"
          ? String(aValue).localeCompare(String(bValue))
          : String(bValue).localeCompare(String(aValue));
      }
    });

    setFilteredData(sortedData);
  };

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const column = event.target.value;
    if (column) {
      handleSort(column);
    }
  };

  if (error) {
    return (
      <div className="container mt-4">
        <Heading label="Error" variant="heading2" className="mb-4" />
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className=" mt-4">
      <div className="row mb-3">
        <div className="col-6">
          <Heading label="View Vendors Log" variant="heading2" className="mb-4" />
        </div>
        <div className="col-6 d-flex justify-content-end">
          <select
            className="form-select w-auto me-2"
            value={itemsPerPage}
            onChange={handleLimitChange}
          >
            <option value={100}>100</option>
            <option value={200}>200</option>
            <option value={500}>500</option>
            <option value={1000}>1000</option>
          </select>
          {/* <select
            className="form-select w-auto me-2"
            onChange={handleSortChange}
          >
            <option value="">Sort By</option>
            <option value="study_date">Study Date</option>
            <option value="patient_id">Patient Id</option>
            <option value="patient_name">Patient Name</option>
            <option value="patient_dob">Date of Birth</option>
            <option value="exam_code">Exam Code</option>
            <option value="facility_name">Facility</option>
          </select> */}
          <input
            type="text"
            className="form-control w-auto"
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </div>

      {/* Bootstrap Modal */}
      {isGeneratingPDF && (
        <div
          className="modal fade show"
          tabIndex={-1}
          role="dialog"
          style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-body">
                <h4>Hang on, generating your PDF...</h4>
              </div>
            </div>
          </div>
        </div>
      )}

      <div id="pdf-content">
        <p className="mx-3">
          {filteredData.length > 0
            ? `${(currentPage - 1) * itemsPerPage + 1}-${Math.min(
              currentPage * itemsPerPage,
              vendorsDataCount
            )} of ${vendorsDataCount}`
            : "No records available"}
        </p>
        <div className={Styles.TableMainWrapper}>
          {/* Header Table */}
          <table className={Styles.FixedHeaderTable}>
            <colgroup>
               <col style={{ width: "10%" }} />
              <col style={{ width: "25%" }} />
              <col style={{ width: "25%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "20%" }} />
              <col style={{ width: "8%" }} />
            </colgroup>
            <thead className={Styles.TableHead}>
              <tr>
                {headerMap.map((header, index) => (
                  <th
                    key={index}
                    style={{ cursor: "pointer", userSelect: "none" }}
                    onClick={() => handleSort(header.key)}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 4}}>
                      <Heading
                        label={header.label}
                        variant="heading4"
                        className="graphik-reg-i c-gray"
                      />
                      <span style={{ display: "flex", flexDirection: "column", alignItems: "center", marginLeft: 2 }}>
                        <IoChevronUp
                          style={{
                            color:
                              sortColumn === header.key && sortOrder === "asc"
                                ? "#3ba4c6"
                                : "#bdbdbd",
                            fontSize: 16,
                            marginBottom: -4,
                          }}
                        />
                        <IoChevronDown
                          style={{
                            color:
                              sortColumn === header.key && sortOrder === "desc"
                                ? "#3ba4c6"
                                : "#bdbdbd",
                            fontSize: 16,
                            marginTop: -4,
                          }}
                        />
                      </span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
          </table>

          {/* Scrollable Body Table */}
          <div className={Styles.ViewScrollableBody}>
            <table>
              <colgroup>
                <col style={{ width: "10%" }} />
              <col style={{ width: "25%" }} />
              <col style={{ width: "25%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "20%" }} />
              <col style={{ width: "8%" }} />
              </colgroup>
              <tbody>
                {loading ? (
                  <PacsTableLoader rows={10} />
                ) : filteredData.length > 0 ? (
                  filteredData.map((record, index) => (
                    <tr key={index}>
                      <td>{record.patient_id || "N/A"}</td>
                      <td>{record.study_date || "N/A"}</td>
                      <td>{record.patient_name || "N/A"}</td>
                      <td>{record.exam_desc || "N/A"}</td>
                      <td>{record.facility_name || "N/A"}</td>
                      <td>{record.price || "N/A"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={headerMap.length}>No data available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center">
        <PaginationComponent
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={itemsPerPage}
          total={vendorsDataCount}
        />
      </div>

    </div>
  );
};

export default ViewVendorsLog;