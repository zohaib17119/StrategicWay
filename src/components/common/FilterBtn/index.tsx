import Styles from "./styles.module.scss";
import { useMemo, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

interface IFilterBtn {
  customClasses?: string;
  label?: string;
  option?: any[];
  style?: React.CSSProperties;
  className?: string;
  onChange?: (e: any) => void;
  value?: string;
}
const FilterBtn = ({ customClasses = '', className = "", style = {}, ...props }: IFilterBtn) => {
  const [optionsArr, setOptionsArr] = useState([]);
  useMemo(() => {
    if (!props?.option?.length) return;
    const transformed_options = props?.option?.map((option) => {
      return {
        value: option?._id,
        label:
          option?.title ||
          option?.name ||
          option?.jobTitle ||
          option?.applicantName ||
          option?.firstName ||
          option?.first_name,
        image: option?.image,
        ...option,
      };
    });
    setOptionsArr(transformed_options);
  }, [props?.option]);

  return (
    <div style={style} className={`${Styles.filterBtn} ${Styles[customClasses]} ${className}`}>
      <select name="" id="" defaultValue={props?.label} value={props?.value} onChange={props.onChange}>
        <option value="">{props.label}</option>
        {props?.option?.map((option: any, index: any) => {
          return <option key={index} value={option.value}>
            {option?.title ||
              option?.name ||
              option?.jobTitle ||
              option?.applicantName ||
              option?.firstName ||
              option?.first_name ||
              option?.label}

          </option>;
        })}
      </select>
      <span className={Styles.iconCaret}>
        <FiChevronDown  />
      </span>
    </div>
  );
};

export default FilterBtn;
