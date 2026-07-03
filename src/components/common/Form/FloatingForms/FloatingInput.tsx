
import React from "react";
import Styles from "./styles.module.scss";

interface IFloatingInput {
  onChange: any;
  type: 'text' | 'password' | 'email' | 'number'
  name: string
  label: string
  value?: string
  variant?: string 
}

function FloatingInput({ onChange,variant, ...props }:IFloatingInput) {
  return (
    <div className={`${Styles.floatingInputMain}`}>
      <input
        type={props.type}
        placeholder={`${props.label}`}
        name={props.name}
        onChange={onChange}
        value={props.value}
        className={`${Styles.floatingInput} ${Styles[variant]}`}
        {...props}
      />
      <label className={`${Styles.floatingLabel} `}>{props.label}</label>
    </div>
  );
}

export default FloatingInput;