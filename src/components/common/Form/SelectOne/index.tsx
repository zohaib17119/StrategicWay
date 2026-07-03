
import React, { useMemo, useState } from 'react';
import Select from 'react-select';
import CreatableSelect from 'react-select/creatable';
import './style.css';
export interface ISelectOneOption {
  _id: string | number;
  title?: string | number;
  name?: string | number;
  label?: string;
  jobTitle?: string;
  applicantName?: string;
  firstName?: string;
  lastName?: string;
  first_name?: string;
  image?: string;
  noOptionMessage?: string;
  Language?: string
  Gender?: string
  display_name?: string
  gender?: string
  logo?: any
  showFullName?: boolean
  type?: string
  fileName?: string
  showInfo?: boolean
  infoContent? : string
}
interface ISelectOne {
  options?: ISelectOneOption[];
  value?: ISelectOneOption | ISelectOneOption[] | null | undefined;
  onChange?: (e: any) => void;
  onCreateOption?: (inputValue: string) => void;
  placeholder?: string;
  getOptionLabel?: any;
  getOptionValue?: any;
  multiple?: boolean;
  variant?: "round" | "squared" | "bottomOutline" | "withoutOutLine";
  size?: "x-small" | "small" | "medium" | "large";
  addable?: boolean;
  customClasses?: string;
  label?: string;
  name?: string;
  disabled?: boolean;
  noOptionMessage?: React.ReactNode;
  addNew?;
  showSeachIcon?: boolean;
  showFullName?: boolean;
  showInfo?: boolean;
  infoContent? : string;
  renderSelectedBelow?: boolean;
  createOptionLabel?: (inputValue: string) => string;
  isCreatingOption?: boolean;
}
const SelectOne = ({
  multiple = false,
  options = [],
  variant = "round",
  size = "small",
  customClasses = " ",
  disabled = false,
  noOptionMessage = "",
  showFullName = false,
  renderSelectedBelow = false,
  createOptionLabel,
  isCreatingOption = false,
  ...props
}: ISelectOne) => {
  const [optionsArr, setOptionsArr] = useState([]);
  const SelectComponent = props.addable ? CreatableSelect : Select;

  useMemo(() => {
    if (!options?.length) return;
    const transformed_options = options?.map((option) => {
      return {
        value: option?._id,
        label:
          option?.title ||
          option?.name ||
          option?.jobTitle ||
          option?.applicantName ||
          option?.firstName ||
          option?.lastName ||
          option?.type ||
          option?.fileName ||
          option?.first_name,
        image: option?.image,
        //@ts-ignore
        logo: option?.meta?.logos ? option?.meta?.logos[0]?.href : '',
        ...option,
      };
    });
    setOptionsArr(transformed_options);
  }, [options]);

  // Get formatOptionLabel for all variants
  const getFormatOptionLabel = (option) => {
    return (
      <div className="optionItem">
        {option.logo && (
          <img 
            className="logo" 
            src={option.logo} 
            alt="logo" 
          />
        )}
        {option.image && (
          <img 
            className="image" 
            src={option.image} 
            alt="image" 
          />
        )}
        <span className="text">
          {showFullName && option?.firstName && option?.lastName && option?.type
            ? `${option?.firstName} ${option?.lastName}`
            : option?.title ||
            option?.name ||
            option?.jobTitle ||
            option?.applicantName ||
            option?.firstName ||
            option?.first_name ||
            option?.label ||
            option?.Language ||
            option?.Gender ||
            option?.display_name ||
            option?.gender ||
            option?.type ||
            option?.fileName}
        </span>
      </div>
    );
  };

  const getOptionDisplayLabel = (option: any) => {
    if (!option) return '';
    if (showFullName && option?.firstName && option?.lastName && option?.type) {
      return `${option?.firstName} ${option?.lastName}`;
    }
    return (
      option?.title ||
      option?.name ||
      option?.jobTitle ||
      option?.applicantName ||
      option?.firstName ||
      option?.first_name ||
      option?.label ||
      option?.Language ||
      option?.Gender ||
      option?.display_name ||
      option?.gender ||
      option?.type ||
      option?.fileName ||
      ''
    );
  };

  const selectedValues = (multiple && renderSelectedBelow && Array.isArray(props.value)) ? props.value : [];

  const handleRemoveSelected = (toRemove: any) => {
    if (disabled) return;
    const toRemoveKey = toRemove?.value ?? toRemove?._id;
    const next = selectedValues.filter((v: any) => (v?.value ?? v?._id) !== toRemoveKey);
    props.onChange?.(next);
  };

  return (
    <div className={`selectWrapper ${variant}`}>
      {props.label && (
        <label className="label" htmlFor="labelSelect">
          {props.label}
        </label>
      )}
      <SelectComponent
        options={optionsArr}
        value={props.value}
        closeMenuOnSelect={true}
        className={`react-select-container ${variant} ${size} ${customClasses}${multiple && renderSelectedBelow ? " react-select-values-below" : ""}`}
        classNamePrefix="react-select"
        onChange={props.onChange}
        isMulti={multiple}
        controlShouldRenderValue={!(multiple && renderSelectedBelow)}
        placeholder={props.placeholder || "Select..."}
        isDisabled={disabled}
        noOptionsMessage={() => noOptionMessage}
        formatOptionLabel={getFormatOptionLabel}
        onCreateOption={props.onCreateOption}
        formatCreateLabel={createOptionLabel}
        isLoading={isCreatingOption}
        isValidNewOption={(inputValue: string, selectValue: any, selectOptions: any) => {
          if (!props.addable || !inputValue?.trim()) return false;
          const normalizedInput = inputValue.trim().toLowerCase();
          return !selectOptions?.some((option: any) => {
            const optionLabel = getOptionDisplayLabel(option)?.trim().toLowerCase();
            return optionLabel === normalizedInput;
          });
        }}
        {...props}
      />

      {multiple && renderSelectedBelow && selectedValues?.length > 0 && (
        <div className="react-select-selected-below" aria-label="Selected options">
          {selectedValues.map((opt: any) => {
            const label = getOptionDisplayLabel(opt);
            const key = String(opt?.value ?? opt?._id ?? label);
            return (
              <div className="react-select-selected-chip" key={key} title={label}>
                <span className="react-select-selected-chip__label">{label}</span>
                {!disabled && (
                  <button
                    type="button"
                    className="react-select-selected-chip__remove"
                    aria-label={`Remove ${label}`}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleRemoveSelected(opt);
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SelectOne;
