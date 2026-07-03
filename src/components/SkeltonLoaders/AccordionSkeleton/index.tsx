import React from "react";
import { Placeholder } from "react-bootstrap";
import "./skeleton.css";

interface AccordionSkeletonProps {
  count?: number;
}

const AccordionSkeleton: React.FC<AccordionSkeletonProps> = ({ count = 10 }) => {
  return (
    <div className="accordion-div mb-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="mb-4 border-0 shadow rounded-4 skeleton-shimmer"
          style={{
            border: "1px solid #dee2e6",
            borderRadius: "0.5rem",
            overflow: "hidden"
          }}
        >
          {/* Header Row Skeleton */}
          <div className="accordion-headerr px-0">
            <div className="w-100 table-responsive">
              <table className="table table-sm mb-0" style={{ backgroundColor: "transparent" }}>
               
                <tbody>
                  <tr>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "80%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "90%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "85%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "75%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "70%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "50%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "60%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "60%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "40%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "80%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                    <td className="text-end" style={{ backgroundColor: "transparent", border: "none" }}>
                      <Placeholder animation="wave" style={{ width: "40%", backgroundColor: "rgba(0,0,0,0.1)" }} />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          
          </div>
        </div>
      ))}
    </div>
  );
};

export default AccordionSkeleton;
