import React, { useEffect, useRef, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import Styles from "./styles.module.scss";

type Item = { id: string | number; label: string };

interface DropdownProps {
  items: Item[];
  value: Item | null;
  onChange: (next: Item | null) => void;
  placeholder?: string;
  className?: string;
  showAllOption?: boolean;
  allLabel?: string;
}

const Dropdown: React.FC<DropdownProps> = ({
  items,
  value,
  onChange,
  placeholder = "Select…",
  className = "",
  showAllOption = true,
  allLabel = "Show All",
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className={`${Styles.DropdownWrapper} ${className}`} ref={dropdownRef}>
      <button
        type="button"
        className={Styles.DropdownTrigger}
        onClick={() => setOpen(!open)}
      >
        <span className={Styles.DropdownLabel}>
          {value ? value.label : placeholder}
        </span>
        {open ? <IoIosArrowUp className="c-primary f20" /> : <IoIosArrowDown className="c-primary f20" />}
      </button>

      {open && (
        <div className={Styles.DropdownMenu}>
          {showAllOption && (
            <div
              className={`${Styles.DropdownItem} ${!value ? Styles.isSelected : ""}`}
              onClick={() => {
                onChange(null);
                setOpen(false);
              }}
            >
              {allLabel}
            </div>
          )}

          {items.length ? (
            items.map((item) => (
              <div
                key={item.id}
                className={`${Styles.DropdownItem} ${
                  value?.id === item.id ? Styles.isSelected : ""
                }`}
                onClick={() => {
                  onChange(item);
                  setOpen(false);
                }}
              >
                {item.label}
              </div>
            ))
          ) : (
            <div className={Styles.DropdownEmpty}>No items</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
