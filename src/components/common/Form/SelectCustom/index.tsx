import { useMemo, useState } from "react";
import Select from "react-select";
import { GrAdd, GrClose } from "react-icons/gr";
import "./style.css";
interface ISelectCustomOption {
  _id: string;
  title?: string;
  name?: string;
}
interface ISelectCustom {
  options: ISelectCustomOption[];
  value?: ISelectCustomOption | {};
  onChange: (e: any) => void;
  saveOption?: (e: any) => void;
  placeholder?: string;
  multiple?: boolean;
  variant?: "round" | "squared" | "bottomOutline";
  addable?: boolean;
  customClass?: string;
  showModal?: () => void;
  departToggleIcon?: boolean;
  setIsAddableInpVisible?: (param: boolean) => void;
  personaMultipleSelect?: boolean;
}
const SelectCustom = ({ personaMultipleSelect = false, departToggleIcon = false, multiple = false, options, showModal, variant = "round", addable = false, customClass, setIsAddableInpVisible = () => { return false }, ...props }: ISelectCustom) => {
  const [optionsArr, setOptionsArr] = useState([]);
  useMemo(() => {
    if (!options?.length) return;
    const transformed_options = options?.map((option) => {
      return {
        value: option._id,
        label: option?.title || option?.name,
        ...option,
      };
    });
    setOptionsArr(transformed_options);
  }, [options]);

  const [newOption, setNewOption] = useState<string>("");
  const [showInputOption, setShowInputOption] = useState(false);

  const handleCreateOption = () => {
    if (newOption.trim() === "") return;

    const option = {
      label: newOption,
      value: newOption.toLowerCase().replace(/\s/g, "-"),
      newOption: true,
    };
    setOptionsArr([...optionsArr, option]);
    setNewOption("");
    setShowInputOption(false);
    setIsAddableInpVisible(false)
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (props?.saveOption) {props?.saveOption(newOption); }
      handleCreateOption();
    }
  };

  return (
    <>
      {
        personaMultipleSelect && (
          <div
            className={`${personaMultipleSelect ? "creatableSelect_main" : ""} ${customClass}  d-flex`}
          >
            {showInputOption ? (
              <input
                type="text"
                value={newOption}
                onChange={(e) => setNewOption(e.target.value)}
                placeholder="Enter a new option..."
                className="addNewOption_input"
                onKeyDown={handleKeyDown}
              />
            ) : (
              <Select
                options={optionsArr}
                value={props.value}
                closeMenuOnSelect={true}
                className={`selectOneMain_rimsha12  w-100 ${variant} ${customClass}`}
                onChange={props.onChange}
                isMulti={multiple}
                placeholder={props.placeholder || "Select ... "}
                styles={customStylesSelect}
                {...props}
              />
            )}
            <span
              className="addIcons_rim  dflexCenter cursor-pointer"
              onClick={() => {
                if (showModal) {
                  showModal();
                } else {
                  if (departToggleIcon) {
                    setNewOption("");
                  }
                  setShowInputOption(!showInputOption);
                  setIsAddableInpVisible(!showInputOption);
                }
              }}
            >
              {!departToggleIcon && <GrAdd />}
              {departToggleIcon && (showInputOption ? <GrClose /> : <GrAdd />)}

            </span>
          </div>
        )
      }
      {addable ? (
        <div
          className={`${addable ? "creatableSelect_main" : ""} ${customClass}  dflexCenter`}
        >
          {showInputOption ? (
            <input
              type="text"
              value={newOption}
              onChange={(e) => setNewOption(e.target.value)}
              placeholder="Enter a new option..."
              className="addNewOption_input"
              onKeyDown={handleKeyDown}
            />
          ) : (
            <Select
              options={optionsArr}
              value={props.value}
              closeMenuOnSelect={true}
              className={`SelectCustomMain_qambar ${variant} ${customClass}`}
              onChange={props.onChange}
              isMulti={multiple}
              placeholder={props.placeholder || "Select ... "}
              styles={customStylesSelect}
              {...props}
            />
          )}
          <span
            className="addIcon border dflexCenter cursor-pointer"
            onClick={() => {
              if (showModal) {
                showModal();
              } else {
                if (departToggleIcon) {
                  setNewOption("");
                }
                setShowInputOption(!showInputOption);
                setIsAddableInpVisible(!showInputOption);
              }
            }}
          >
            {!departToggleIcon && <GrAdd />}
            {departToggleIcon && (showInputOption ? <GrClose /> : <GrAdd />)}

          </span>
        </div>
      ) : (
        !personaMultipleSelect &&
        <Select
          options={optionsArr}
          value={props.value}
          closeMenuOnSelect={true}
          className={`SelectCustomMain_qambar ${variant} ${customClass}`}
          onChange={props.onChange}
          isMulti={multiple}
          placeholder={props.placeholder || "Select ... "}
          styles={customStylesSelect}
          {...props}
        />

      )}
    </>
  );
};

export default SelectCustom;

const customStylesSelect = {
  placeholder: (provided, state) => ({
    ...provided,
    textTransform: "capitalize",
  }),

  option: (provided, state) => ({
    ...provided,
    textTransform: "capitalize",
  }),

  input: (provided, state) => ({
    ...provided,
    textTransform: "capitalize",
  }),
};
