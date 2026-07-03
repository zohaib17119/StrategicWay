import { useEffect, useState } from "react";
import { Pagination } from "react-pagination-bar";
import "react-pagination-bar/dist/index.css";
import styles from "./style.module.scss";

const PaginationComponent = ({
  currentPage,
  setCurrentPage,
  limit = 10,
  total,
  className = ""
}: {
  currentPage: number;
  setCurrentPage: (param: number) => void;
  limit?: number;
  total: number;
  className?: string;
}) => {

  const [itemsPerPage, setItemsPerPage] = useState(limit);

  useEffect(() => {
    setItemsPerPage(total <= limit ? total : limit);
  }, [total, limit])

  return (
    <>
      {total <= itemsPerPage ? (
        <nav className={`rpb-root ${styles.Naver} ${className}`}>
          <ul
            id="rpb-pagination"
            aria-label="Pagination Navigation, Current Page 1"
          >
            <li>
              <button
                className="rpb-item rpb-item--disabled"
                aria-label="Go to first page"
                disabled={true}
              >
                Start
              </button>
            </li>
            <li>
              <button
                className="rpb-item rpb-item--disabled"
                aria-label="Go to previous page"
                disabled={true}
              >
                Prev
              </button>
            </li>
            <li>
              <button
                aria-label="Go to Page 1"
                aria-current="true"
                className="rpb-item _custom-item--active_hpgjd_1"
                disabled={true}
              >
                1
              </button>
            </li>
            <li>
              <button
                aria-label="Go to next page"
                className="rpb-item"
                disabled={true}
              >
                Next
              </button>
            </li>
            <li>
              <button
                className="rpb-item"
                aria-label="Go to last page"
                disabled={true}
              >
                Last
              </button>
            </li>
          </ul>
        </nav>
      ) : (
        <Pagination
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={(pageNumber) => setCurrentPage(pageNumber)}
          totalItems={total}
          pageNeighbours={2}
          prevLabel="Prev"
          nextLabel="Next"
          startLabel="Start"
          endLabel="Last"
          customClassNames={{
            rpbItemClassNameActive: styles["custom-item--active"],
            rpbRootClassName: " rpb-root " + className,
          }}
        />
      )}
    </>
  );
};

export default PaginationComponent;
