import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function ContentThemeCalendarSkeleton({ rows = 5 }) {
  return (
    <div className="w-full">
      <table className="w-full">
        <thead>
          <tr>
            <th>
              <Skeleton height={20} width="80%" />
            </th>
            <th>
              <Skeleton height={20} width="70%" />
            </th>
            <th>
              <Skeleton height={20} width="90%" />
            </th>
            <th>
              <Skeleton height={20} width="60%" />
            </th>
          </tr>
        </thead>
        <tbody>
          {[...Array(rows)].map((_, index) => (
            <tr key={`content-theme-skeleton-${index}`}>
              {/* Week column */}
              <td>
                <Skeleton height={16} width="85%" />
              </td>
              
              {/* Theme column */}
              <td>
                <Skeleton height={16} width="90%" />
              </td>
              
              {/* Primary Objective column */}
              <td>
                <Skeleton height={16} width="95%" />
              </td>
              
              {/* Channel column */}
              <td>
                <Skeleton height={16} width="75%" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ContentThemeCalendarSkeleton;