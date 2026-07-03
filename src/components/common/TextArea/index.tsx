import React from "react";
import Styles from "./styles.module.scss";
import { Controller, useController, UseControllerProps } from "react-hook-form";

const TextArea = (props: {
  label?: string,
  placeholder?: string,
  onChange?: (e: React.BaseSyntheticEvent) => any,
  value?: string,
  labelfontSize?: string,
  action?: any,
  control?: any | UseControllerProps["control"],
  name?: string 
  eventModal?:boolean
  required?:boolean
  disabled?:boolean
  variant?: 'normal' | 'borderBottom' | 'heightfiftypx' | 'NoBorders'
}) => {
  
  const {
    field: { name },
    fieldState: { error },
    formState: { isSubmitted },
  } = props.control
    ? useController({
        name: props.name || "",
        control: props.control || {},
      })
    : {
        field: { name: "" },
        fieldState: { error: "" },
        formState: { isSubmitted: false },
      } as any;
  return (
    <>
    { 
      props.control?
      <div className={`${Styles.TextAreaQa} ${Styles[props.variant]}`}>
      {props.label ? <label className={`${!props.eventModal?"labelClass":""} ${props.labelfontSize}`} htmlFor="inp"> {props.label} </label> : ""}
      <div className={Styles.textAreaBox}>
      <Controller
          name={name}
          control={props.control}
          render={({ field }) => (
            <textarea
              {...field}
              placeholder={props.placeholder}
              onChange={(e) => {
                field.onChange(e);          // keep RHF in sync
                props.onChange?.(e);        // let parent clear local error
              }}
              disabled={props.disabled}
            />
          )}
        />
        {props.action ? (
          <span className={Styles.actions}> {props.action} </span>
        ) : (
          ""
        )}
      </div> 
      {props.required && (
          error && isSubmitted ? (
            <p className="c-red f16" id={`validation-schema-${name}`}>
              {error.message || "Invalid input!"}
            </p>
          ) : (
            ""
          )
      )}
    </div>
    :
      <div className={`${Styles.TextAreaQa} ${Styles[props.variant]}`}>
      {props.label ? <label htmlFor="inp"> {props.label} </label> : ""}
      <div className={Styles.textAreaBox}>
        <textarea name={props.name} id="" placeholder={props.placeholder} onChange={props.onChange} value={props.value} disabled={props.disabled}>
        </textarea>
        {props.action ? (
          <span className={Styles.actions}> {props.action} </span>
        ) : (
          ""
        )}
      </div>
    </div>

    }
    </>
    
  );
};

TextArea.defaultProps = {
  type: "text",
  placeholder: "Description here",
}

export default TextArea;
