import React from "react";
import { Dropdown } from "react-bootstrap";
import { IoIosArrowDown } from "react-icons/io";
import cx from "classnames";
import Styles from "./styles.module.scss";
import { useAuth } from "src/hooks/useAuth";

export type StatusOption = {
  label: string;
  color: string; // hex or CSS var
  value?: string;
};
export interface PriorityOption {
  label: string;
  color: string; // hex or CSS var
  value?: string;
}
export const PRIORITY_OPTIONS: PriorityOption[] = [
  { label: "Low",    value: "LOW",    color: "var(--green)" }, 
  { label: "Medium", value: "MEDIUM", color: "var(--yellow)" }, 
  { label: "High",   value: "HIGH",   color: "var(--red)" },
];
export const DEFAULT_TASK_STATUS_OPTIONS: StatusOption[] = [
  { label: "Ready To Test", value: "READY_TO_TEST" , color: "var(--yellow)" }, // orange
  { label: "Accepted",      value: "ACCEPTED" , color: "var(--primary)" }, // teal/blue
  { label: "Rejected",      value: "REJECTED" , color: "var(--red)" }, // red
  { label: "Blocked",       value: "BLOCKED" , color: "var(--gray)" }, // gray
  { label: "Reopened",      value: "REOPENED" , color: "var(--c-radish-orange)" }, // red
];

export interface StatusDropdownProps {
  value: string | null;
  onChange: (value: string | null) => void;
  options?: StatusOption[];
  placeholder?: string;
  className?: string;                // extra class for the wrapper
  menuClassName?: string;            // optional extra menu class
  toggleClassName?: string;          // optional extra toggle class
  width?: number | string;           // e.g. 240 or "100%"
  id?: string;                       // for accessibility/tests
  isPriority?: boolean;              // to use priority options
  allowClear?: boolean;              // allow clearing selection
  clearLabel?: string;               // label for clear option
}

const StatusDropdown: React.FC<StatusDropdownProps> = ({
  value,
  onChange,
  options,
  placeholder = "Select",
  className,
  menuClassName,
  toggleClassName,
  width = 240,
  id = "status-dropdown",
  isPriority = false,
  allowClear = true,
  clearLabel = "None",
}) => {
  const { permission } = useAuth();
  let dropdownOptions = options || (isPriority ? PRIORITY_OPTIONS : DEFAULT_TASK_STATUS_OPTIONS);
  
  if (!isPriority && !permission['tasksAdmin'] && permission['qaMode']) {
    dropdownOptions = dropdownOptions.filter(
      (opt) => opt.value === "READY_TO_TEST" || opt.value === "BLOCKED"
    );
  }
  const selected = dropdownOptions.find((o) => o.value === value);

  return (
    <div
      className={cx(Styles.statusSelectWrapper, className)}
      style={{ width: typeof width === "number" ? `${width}px` : width }}
    >
      <Dropdown onSelect={(eventKey) => onChange(eventKey || null)}>
        <Dropdown.Toggle
          id={id}
          className={cx(Styles.statusSelectToggle, toggleClassName)}
          variant="light"
        >
          <span className={Styles.valueWrap}>
            {selected ? (
              <>
                <span
                  className={Styles.statusDot}
                  style={{ backgroundColor: selected.color }}
                />
                <span className={Styles.valueText}>{selected.label}</span>
              </>
            ) : (
              <span className={Styles.placeholder}>{placeholder}</span>
            )}
          </span>
          <span className={Styles.caret}>
            <IoIosArrowDown />
          </span>
        </Dropdown.Toggle>

        <Dropdown.Menu className={cx(Styles.statusMenu, menuClassName)} align="start">
          {dropdownOptions.map((opt) => (
            <Dropdown.Item
              key={opt.value || opt.label}
              eventKey={opt.value}
              className={Styles.statusItem}
              active={value === opt.value}
            >
              <span
                className={Styles.statusDot}
                style={{ backgroundColor: opt.color }}
              />
              <span className={Styles.itemText}>{opt.label}</span>
            </Dropdown.Item>
          ))}
          {allowClear && (
            <Dropdown.Item
              eventKey={null}
              className={cx(Styles.statusItem, Styles.clearItem)}
              active={value === null}
            >
              <span className={Styles.itemText} style={{ fontStyle: 'italic', opacity: 0.7 }}>
                {clearLabel}
              </span>
            </Dropdown.Item>
          )}
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
};

export default StatusDropdown;
