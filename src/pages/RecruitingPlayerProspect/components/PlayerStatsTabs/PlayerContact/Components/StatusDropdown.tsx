// src/components/StatusDropdown.tsx

import { Dropdown } from "react-bootstrap";
import { IoIosArrowDown } from "react-icons/io";
import Styles from "../styles.module.scss";

interface StatusDropdownProps {
  selectedStatus: string;
  currentlySelectedStatus: (status: string) => void;
  getStatusBackgroundColor: (status: string) => string;
}

const StatusDropdown = ({
  selectedStatus,
  currentlySelectedStatus,
  getStatusBackgroundColor,
}: StatusDropdownProps) => {
  return (
    <Dropdown className="PlayerStatusfilteredDropdown" onSelect={currentlySelectedStatus}>
      <Dropdown.Toggle id="dropdown-basic">
        <div className="w-100 d-flex justify-content-between">
          {selectedStatus ? (
            <div className="d-flex align-items-center gap-3">
              <div
                className={Styles.StatusFilterCircle}
                style={{
                  backgroundColor: getStatusBackgroundColor(selectedStatus),
                  height: "10px",
                  width: "10px",
                }}
              ></div>
              {selectedStatus}
            </div>
          ) : (
            <div>Status</div>
          )}
          <div>
            <IoIosArrowDown />
          </div>
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item eventKey="">All Status</Dropdown.Item>
        {["Applied", "Potential Candidate", "Interviewed", "Hired", "Rejected"].map(
          (status) => (
            <Dropdown.Item
              key={status}
              eventKey={status}
              className={Styles.alignTheDotAndOption}
            >
              <div
                className={Styles.StatusFilterCircle}
                style={{
                  backgroundColor: getStatusBackgroundColor(status),
                  height: "10px",
                  width: "10px",
                }}
              ></div>{" "}
              <span className={Styles.addSpacingBetweenDotsAndTitle}>
                {status}
              </span>
            </Dropdown.Item>
          )
        )}
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default StatusDropdown;
