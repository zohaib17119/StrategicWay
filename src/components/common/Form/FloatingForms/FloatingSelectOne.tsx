/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Styles from "./styles.module.scss";
import { FiChevronDown } from "react-icons/fi";

interface IFloatingSelectOne {
  optionsdata?: any,
  defaultValue?: string,
  label?: string,
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void,
  name?: string,
  customClass?: string,
}
// @ts-ignore: Ignoring TSLint Warnings
function FloatingSelectOne(props: IFloatingSelectOne) {
  const selectOptions = props.optionsdata.map((ele: any, id: number) => {
    return (
      <option key={id} value={ele.value}>
        {ele.title || ele.name}
      </option>
    );
  });

  return (
    <>
      <div className={`${Styles.floatingSelectMain} ${Styles[props.customClass]}`}>
        <select className={`${Styles.floatingSelect}`} name={props.name} onChange={props.onChange} defaultValue={props.defaultValue} >
          {selectOptions}
        </select>
        <label className={Styles.floatingLabel}>{props.label}</label>
        <span className={Styles.downIcon}>
          <FiChevronDown />
        </span>
      </div>
    </>
  );
}

export default FloatingSelectOne;
