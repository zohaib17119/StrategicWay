
import React from "react";
import Styles from "./styles.module.scss";
interface IPresentationCardFilterProps {
  defaultValue: string;
  fiterOptions: { value: string; label: string }[];
  disabled?: boolean;
  onchangedValue?: (value: { value: string; label: string }) => void;
}
const PresentationCardFilter = ({
  defaultValue,
  fiterOptions,
  disabled,
  onchangedValue,
}: IPresentationCardFilterProps) => {
  const handleSelectionChange = (e) => {
    const selectedOption = fiterOptions.find(
      (option) => option.value === e.target.value
    );
    onchangedValue?.(selectedOption);
  };
  return (
    <div className={Styles.cardSelect}>
      <select
        onChange={handleSelectionChange}
        className="form-select"
        defaultValue={defaultValue}
        disabled={disabled}
      >
        {fiterOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
export default PresentationCardFilter;
