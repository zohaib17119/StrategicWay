import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Col, Row, Table } from "react-bootstrap";
import { AppDispatch } from "src/store";
import { openJobsAction } from "src/store/apps/recruitment";
import Loading from "src/components/Loading";
import Heading from 'src/components/common/Heading';
import PaginationComponent from "src/components/Pagination";
import "./CareerSiteApplications.css";
import { useCareerSite } from "src/hooks/form/useCareerSite";

const CareerSiteApplications = () => {
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: any) => state.recruitment);
  const { openJobs } = useSelector((state: any) => state.recruitment);
  const [currentPage, setCurrentPage] = useState(1);
  const pagePostsLimit = 10;
 
  useEffect(() => {
    dispatch(openJobsAction(currentPage));
  }, []);
  useEffect(() => {
    dispatch(openJobsAction(currentPage));
  }, [currentPage]);
  const { store: { applicationData } } = useCareerSite(null)

  const generateTable = (data: any[]) => {
    if (!Array.isArray(data)) return <p>No data available</p>;

    const labelMap = new Map<string, string>();
    data.forEach(entry => {
      const fields = entry?.data?.fieldsData;
      if (Array.isArray(fields)) {
        fields.forEach(field => {
          const rawLabel = field?.field_label?.trim();
          if (rawLabel && field.field_type !== "form_title") {
            const normalized = rawLabel.toLowerCase();
            if (!labelMap.has(normalized)) {
              labelMap.set(normalized, rawLabel);
            }
          }
        });
      }
    });

    const labels = Array.from(labelMap.values());
    const keys = Array.from(labelMap.keys());

    const tableHeader = labels.map(label => <th key={label}>{label}</th>);
    const tableRows = data.map((entry, idx) => {
      const fields = entry?.data?.fieldsData;
      const rowData: Record<string, string> = {};

      if (Array.isArray(fields)) {
        fields.forEach(field => {
          const label = field?.field_label?.trim();
          if (label && field.field_type !== "form_title") {
            rowData[label.toLowerCase()] = field.field_value || "";
          }
        });
      }

      if(Object.keys(rowData).length < 1) return null
      return (
        <tr key={entry._id || idx}>
          {keys.map(normalizedKey => (
            <td
              key={normalizedKey}
              style={{
                whiteSpace: "normal",
                padding: "8px",
                wordWrap: "break-word",
              }}
            >
              {rowData[normalizedKey] || ""}
            </td>
          ))}
        </tr>
      );
    });

    return (
      <div
        style={{
          overflowX: "auto",
          overflowY: "auto",
          maxHeight: "500px",
          border: "1px solid #ddd",
          borderRadius: "4px",
        }}
        tabIndex={0}
      >
        <table
          style={{
            width: "max-content",
            borderCollapse: "collapse",
          }}
        >
          <colgroup>
            {keys.map((_, index) => (
              <col key={index} style={{ minWidth: "150px" }} />
            ))}
          </colgroup>
          <thead
            style={{
              position: "sticky",
              top: 0,
              backgroundColor: "#f9f9f9",
              zIndex: 1,
            }}
          >
            <tr>{tableHeader}</tr>
          </thead>
          <tbody>{tableRows}</tbody>
        </table>
      </div>
    );
  };


  return (
    <Loading
      loaded={store.status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <Row className="w-100 px-3">
        <Col md={12}>
          <Heading
            label="Applicants"
            variant="heading3"
            customClasses="graphik-reg"
          />
          <div className="jobs_table ">
            <Table>
              {applicationData.length > 0 ? (
                generateTable(applicationData)
              ) : null}
            </Table>
          </div>
          <div className="job_pagination mb-5">
            <PaginationComponent
              currentPage={currentPage}
              limit={pagePostsLimit}
              setCurrentPage={setCurrentPage}
              total={openJobs?.total || 10}
            />
          </div>
        </Col>
      </Row>
    </Loading>
  );
};

export default CareerSiteApplications;

const RenderPermissionInfo = ({
  permissionInfo,
  acceptPermission
}) => {
  const keys = permissionInfo.reduce((acc, obj) => {
    Object.keys(obj).forEach(key => {
      if (!acc.includes(key)) {
        acc.push(key);
      }
    });
    return acc;
  }, []);

  // Generate table header
  let table = '<table border="1">';
  table += '<tr>';
  keys.forEach(key => {
    table += '<th>' + key + '</th>';
  });
  table += '</tr>';

  // Generate table rows
  permissionInfo.forEach(obj => {
    table += '<tr>';
    keys.forEach(key => {
      table += '<td>' + (obj[key] || '') + '</td>';
    });
    table += '</tr>';
  });

  table += '</table>';
  return table;
};
