import React from "react";
import Styles from "./styles.module.scss";
import { Dropdown, Form } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { HiDotsVertical } from "react-icons/hi";
import { CustomToggleProps } from "src/types/workspace";
interface IFilterDropdowns {
  setSelectedMonth?: (param: any) => void;
  setSelectedYear?: (param: any) => void;
  selectedMonth?: Date;
  selectedYear?: Date;
  mobileView?: boolean;
  mobileViewStyle?: React.CSSProperties;
}

const FilterDropdowns = ({
  setSelectedMonth,
  setSelectedYear,
  selectedMonth,
  selectedYear,
  mobileView = false,
  mobileViewStyle = {},
}: IFilterDropdowns) => {
  const filterMobileViewInit = React.forwardRef(
    (
      { children, onClick }: CustomToggleProps,
      ref: React.Ref<HTMLAnchorElement>
    ) => (
      <div
        style={mobileViewStyle}
        className={`d-flex align-items-center justify-content-space-between position-absolute c-primary cursor-pointer ${Styles.filterMenuIcon}`}
        onClick={(e: any) => {
          e.preventDefault();

          onClick(e);
        }}
      >
        <span className="mx-1">
          <HiDotsVertical
            className={`c-black`}
            style={{ height: "25px", width: "23px" }}
          />
        </span>
      </div>
    )
  );

  return (
    <>
      {mobileView ? (
        <div className={`${Styles.menu_filter}`}>
          <Dropdown autoClose={false} className={`${Styles.FilterDropdown}`}>
          <Dropdown.Toggle as={filterMobileViewInit} />
          <Dropdown.Menu className={Styles.FilterDropdownMenu}>
            <Dropdown.Item href="#">
              <Form.Group className={`my-3 ${Styles.filter_container}`}>
                <DatePicker
                  selected={selectedMonth}
                  onChange={(date: any) => setSelectedMonth(date)}
                  dateFormat={"MMMM"}
                  showMonthYearPicker
                  showFullMonthYearPicker
                  className={`${Styles.selector_outline}`}
                />
                <DatePicker
                  selected={selectedYear}
                  onChange={(date: any) => setSelectedYear(date)}
                  showYearPicker
                  dateFormat="yyyy"
                  className={`${Styles.selector_outline}`}
                />
              </Form.Group>
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
        </div>
      ) : (
        <Form.Group className={`${Styles.filter_div} my-3 ${Styles.filter_container}`}>
          <DatePicker
            selected={selectedMonth}
            onChange={(date: any) => setSelectedMonth(date)}
            dateFormat={"MMMM"}
            showMonthYearPicker
            showFullMonthYearPicker
            className={`${Styles.selector_outline}`}
          />
          <DatePicker
            selected={selectedYear}
            onChange={(date: any) => setSelectedYear(date)}
            showYearPicker
            dateFormat="yyyy"
            className={`${Styles.selector_outline}`}
          />
        </Form.Group>
      )}
    </>
  );
};

export default FilterDropdowns;
